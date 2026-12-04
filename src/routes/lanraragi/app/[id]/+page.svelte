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
	import { format, fromUnixTime } from 'date-fns';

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

		type LocalRequestInit = RequestInit & {
			targetAddressSpace?: 'local' | 'loopback';
		};

		const option: LocalRequestInit = {
			method: 'GET',
			targetAddressSpace: 'local'
		};

		const req = await fetch(url, option);
		const res = await req.json();

		images = res.pages;

		goto('', {
			state: {
				readerModal: true
			}
		});
	}

	function parseTags(tags: string): Map<string, any> {
		const seperatedTags = tags.split(',');
		const map = new Map();
		const tag = [];

		for (const value of seperatedTags) {
			const s = value.split(':');

			if (s.length > 1) {
				if (s[0] === 'date_added') {
					s[0] = 'date added';
					s[1] = format(fromUnixTime(Number(s[1])), 'dd LLL yyyy');
				}

				if (map.has(s[0])) {
					const g = map.get(s[0]);
					g.push(s[1]);
					map.set(s[0], g);

					continue;
				}

				map.set(s[0], [s[1]]);
				continue;
			}

			tag.push(s[0]);
		}

		if (tag.length > 0) {
			map.set('tag', tag);
		}

		console.log(map);

		return map;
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
				<a
					aria-label="back"
					class="active:scale-98 transition-transform p-2 rounded-full bg-zinc-800 block w-fit"
					href="/lanraragi/app"
				>
					<svg
						viewBox="0 0 24 24"
						width="19"
						height="19"
						stroke="currentColor"
						stroke-width="2"
						fill="none"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"
						></polyline>
					</svg>
				</a>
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

					<div class="text-sm space-y-4">
						{#each parseTags(data?.tags!).entries() as [key, value]}
							<div class="flex flex-wrap gap-2 items-center">
								<span class="font-medium capitalize">
									{key}:
								</span>

								{#each value as v}
									<span class="p-1.5 rounded-md bg-gray-800 text-xs">{v}</span>
								{/each}
							</div>
						{/each}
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
