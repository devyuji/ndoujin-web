<script lang="ts">
	import Container from '#lib/components/container.svelte';
	import ImagePreview from '#lib/components/modal/imagePreview.svelte';
	import Loading from '#lib/components/modal/loading.svelte';
	import Preview from '#lib/components/modal/preview.svelte';
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.js';
	import type { ArchiveMetadata, LanraragiConfig } from '#lib/types/lanraragi.js';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { getContext } from 'svelte';

	let { params } = $props();

	let loading = $state(true);
	let hasError = $state(false);

	let data = $state<ArchiveMetadata>();
	let images = $state([]);

	const config = getContext<LanraragiConfig>(lanraragiConfigKey);

	$effect.pre(() => {
		const url = new URL(`/api/archives/${params.id}/metadata`, config.baseUrl);

		fetch(url, { method: 'GET' })
			.then(async (response) => {
				if (!response.ok) {
					throw new Error('api-error');
				}

				let res = await response.json();
				console.log(res);
				data = res;
			})
			.catch((err) => {
				hasError = true;

				console.error(err);
			})
			.finally(() => {
				loading = false;
			});
	});

	function getImageLink(id: string) {
		return new URL(`/api/archives/${id}/thumbnail`, config.baseUrl);
	}

	async function getAllImage() {
		const url = new URL(`/api/archives/${params.id}/files`, config.baseUrl);

		const req = await fetch(url, { method: 'GET', targetAddressSpace: 'local' });
		const res = await req.json();

		images = res.pages;

		goto('', {
			state: {
				readerModal: true
			}
		});
	}
</script>

<main class="grid place-items-center">
	<Container class="space-y-6">
		{#if loading}
			<Loading />
		{:else if hasError}
			<div>
				<p>Something went wrong!</p>
			</div>
		{:else}
			<div>
				<a class="active:scale-98 transition-transform" href="/lanraragi/app">back</a>
			</div>

			<div class="flex md:flex-row flex-col gap-4">
				<div class="lg:h-120 lg:w-100 bg-zinc-800 lg:shrink-0 overflow-hidden rounded-2xl">
					<img
						src={getImageLink(data?.arcid!)}
						alt={data?.title}
						class="size-full object-contain"
					/>
				</div>

				<div class="space-y-4 w-full">
					<h2 class="text-2xl font-semibold text-pretty">{data?.title}</h2>

					<p>{data?.summary}</p>

					<div>
						Total Page: {data?.pagecount}
					</div>

					<div class="text-sm">
						{data?.tags}
					</div>

					<button
						type="button"
						onclick={getAllImage}
						class="bg-red-700 px-4 py-3 text-sm rounded-sm active:scale-98 transition-transform"
					>
						Read Chapter
					</button>
				</div>
			</div>
		{/if}
	</Container>
</main>

{#if page.state.readerModal}
	<Preview {images} />
{/if}
