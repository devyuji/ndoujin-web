<script lang="ts">
	import Container from '#lib/components/container.svelte';
	import ImagePreview from '#lib/components/modal/imagePreview.svelte';
	import Loading from '#lib/components/modal/loading.svelte';
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.ts';
	import type { ArchiveMetadata, LanraragiConfig } from '#lib/types/lanraragi.ts';
	import { getContext } from 'svelte';

	let loading = $state(true);
	let hasError = $state(false);
	let data = $state<ArchiveMetadata[]>([]);
	let newAdded = $state<ArchiveMetadata[]>([]);
	let inputValues = $state({
		search: ''
	});

	const config = getContext<LanraragiConfig>(lanraragiConfigKey);

	$effect(() => {
		if (!inputValues.search) {
			fetchFromLanraragi();
		} else {
			console.log(inputValues.search);
		}
	});

	async function fetchFromLanraragi() {
		try {
			// const status = await navigator.permissions.query({ name: 'local-network' });
			// console.log(status);

			// if (status.state === 'granted') {
			// 	console.log('permission granted');
			// } else {
			// 	console.log('permission not granted');
			// 	hasError = true;
			// 	loading = false;

			// 	return;
			// }

			const url = new URL('/api/archives', config.baseUrl);

			const options: RequestInit = {
				method: 'GET',
				headers: {},
				targetAddressSpace: 'local'
			};

			const req = await fetch(url, options);
			const res = await req.json();

			createDataStructure(res);
		} catch (err) {
			console.error(err);

			hasError = true;
		} finally {
			loading = false;
		}
	}

	function createDataStructure(value: ArchiveMetadata[]) {
		value.sort((a, b) => {
			return a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' });
		});

		data = value;
	}
</script>

{#snippet Card(value: ArchiveMetadata)}
	<a
		href={`/lanraragi/app/${value.arcid}`}
		class="active:scale-98 h-full transition-transform flex flex-col"
	>
		<div class="object-cover mt-auto rounded-2xl overflow-hidden">
			<ImagePreview image={`http://192.168.1.36:7003/api/archives/${value.arcid}/thumbnail`} />
		</div>
		<div class="h-2 mt-auto">
			<p class="truncate text-sm text-left">{value.title}</p>
		</div>
	</a>
{/snippet}

<main class="grid place-items-center">
	<Container>
		{#if loading}
			<Loading />
		{:else if hasError}
			<div class="text-center">
				<p class="text-red-600">Unable to connect to api.</p>
				<button onclick={() => location.reload()} type="button">Retry</button>
			</div>
		{:else}
			<div class="space-y-10">
				<form onsubmit={(e) => e.preventDefault()} class="flex flex-col gap-2">
					<label for="search">Search</label>
					<input
						type="text"
						id="search"
						bind:value={inputValues.search}
						class="p-4 text-sm bg-zinc-900 rounded-lg"
					/>
				</form>

				<!-- <div class="space-y-4">
					<h2 class="text-lg font-semibold">New Added</h2>
					<div class="grid grid-cols-2 sm:grid-cols-3 gap-6">
						{#each newAdded as archive}
							{@render Card(archive)}
						{/each}
					</div>
				</div> -->

				<div class="space-y-4">
					<h2 class="text-lg font-semibold">Doujin</h2>
					<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
						{#each data as archive}
							{@render Card(archive)}
						{/each}
					</div>
				</div>
			</div>
		{/if}
	</Container>
</main>
