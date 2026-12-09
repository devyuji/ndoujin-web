<script lang="ts">
	import Container from '#lib/components/container.svelte';
	import ImagePreview from '#lib/components/modal/imagePreview.svelte';
	import Loading from '#lib/components/modal/loading.svelte';
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.ts';
	import type { LocalRequestInit } from '#lib/types/fetch.ts';
	import type { ArchiveMetadata, LanraragiConfig } from '#lib/types/lanraragi.ts';
	import { getContext, untrack } from 'svelte';
	import Error from '../error.svelte';

	let loading = $state(true);
	let hasError = $state(false);
	let data = $state<ArchiveMetadata[]>([]);
	let inProgressData = $state<ArchiveMetadata[]>([]);
	let inputValues = $state({
		search: ''
	});

	const config = getContext<LanraragiConfig>(lanraragiConfigKey);

	$effect(() => {
		if (!inputValues.search) {
			fetchFromLanraragi();
		} else {
			searchDoujins();
		}
	});

	async function fetchFromLanraragi() {
		if (untrack(() => !loading)) loading = true;
		if (untrack(() => hasError)) hasError = false;

		try {
			const url = new URL('/api/archives', config.baseUrl);

			const options: LocalRequestInit = {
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

	async function searchDoujins() {
		try {
			const url = new URL('/api/search', config.baseUrl);

			url.searchParams.set('filter', `%${inputValues.search}`);
			url.searchParams.set('sortby', 'title');

			const options: LocalRequestInit = {
				method: 'GET',
				headers: {},
				targetAddressSpace: 'local'
			};

			const req = await fetch(url, options);
			const res = await req.json();

			data = res.data;
			inProgressData = [];
		} catch (err) {
			console.error(err);

			hasError = true;
		} finally {
			loading = false;
		}
	}

	function createDataStructure(value: ArchiveMetadata[]) {
		value.forEach((e) => {
			if (e.lastreadtime < 1 || e.progress === e.pagecount) return;

			inProgressData.push(e);
		});

		inProgressData.sort((a, b) => {
			return b.lastreadtime - a.lastreadtime;
		});

		inProgressData = inProgressData.slice(0, 8);

		value.sort((a, b) => {
			return a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: 'base' });
		});

		data = value;
	}

	function getProgressPercentage(value: number, total: number): number {
		return (value / total) * 100;
	}
</script>

{#snippet Card(value: ArchiveMetadata, showProgress: boolean = false)}
	<a
		href={`/lanraragi/app/${value.arcid}`}
		class="active:scale-98 h-70 p-4 rounded-lg transition-transform flex flex-col gap-2"
	>
		<div class="object-cover mt-auto h-full shrink-0 bg-zinc-800 overflow-hidden relative">
			<ImagePreview image={new URL(`/api/archives/${value.arcid}/thumbnail`, config.baseUrl)} />

			{#if showProgress}
				<div
					class="absolute bottom-0 left-0 right-0 h-1 rounded-2xl bg-red-500"
					style={`width: ${getProgressPercentage(value.progress, value.pagecount)}%`}
				></div>
			{/if}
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
			<Error />
		{:else}
			<div class="space-y-10">
				<form onsubmit={(e) => e.preventDefault()} class="flex flex-col gap-2">
					<label for="search">Search</label>
					<input
						type="text"
						id="search"
						bind:value={inputValues.search}
						autocapitalize="off"
						class="p-4 text-sm bg-zinc-900 rounded-lg"
					/>
				</form>

				{#if inProgressData.length > 1}
					<div class="space-y-4">
						<h2 class="text-lg font-semibold">Continue reading</h2>
						<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
							{#each inProgressData as archive}
								{@render Card(archive, true)}
							{/each}
						</div>
					</div>
				{/if}

				<div class="space-y-4">
					<h2 class="text-lg font-semibold">All Series</h2>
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
