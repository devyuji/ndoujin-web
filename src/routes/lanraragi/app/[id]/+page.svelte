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
	import type { LocalRequestInit } from '#lib/types/fetch.js';
	import { debounce } from '#lib/utils/debounce.js';

	let { params } = $props();

	let loading = $state(true);
	let hasError = $state(false);

	let data = $state<ArchiveMetadata>();
	let images = $state<string[]>([]);

	let start = $state(0);
	let lastSyncPage = -1;

	const config = getContext<LanraragiConfig>(lanraragiConfigKey);

	const updateProgressDebounce = debounce(updateProgress, 2000);

	const completePercentage = $derived(((data?.progress! / data?.pagecount!) * 100).toFixed(2));

	$effect.pre(() => {
		console.log('fetching metadata...');

		const url = new URL(`/api/archives/${params.id}/metadata`, config.baseUrl);

		fetch(url, { method: 'GET' })
			.then(async (response) => {
				if (!response.ok) {
					throw new Error('api-error');
				}

				let res = await response.json();

				if (res.lastreadtime > 0) {
					lastSyncPage = res.progress - 1;
				}

				data = res;
			})
			.catch((err) => {
				console.error(err);

				hasError = true;
			})
			.finally(() => {
				loading = false;
			});
	});

	async function updateProgress(pageIndex: number) {
		if (lastSyncPage === pageIndex) {
			return;
		}

		const page = pageIndex + 1;

		try {
			const url = new URL(`/api/archives/${params.id}/progress/${page}`, config.baseUrl);

			const options: LocalRequestInit = {
				method: 'PUT',
				headers: {},
				targetAddressSpace: 'local'
			};

			const req = await fetch(url, options);

			if (!req.ok) {
				return;
			}

			const res = await req.json();
			lastSyncPage = pageIndex;
			start = pageIndex;

			data!.progress = res.page;
			data!.lastreadtime = res.lastreadtime;

			console.log(res);
		} catch (err) {
			console.error(err);
		}
	}

	function getImageLink(id: string) {
		return new URL(`/api/archives/${id}/thumbnail`, config.baseUrl);
	}

	async function getAllImage(resume: boolean = false) {
		if (images.length > 0) {
			console.log('image is already present...');

			if (!resume) start = 0;

			goto('', {
				state: {
					readerModal: true
				}
			});
			return;
		}

		const url = new URL(`/api/archives/${params.id}/files`, config.baseUrl);

		const option: LocalRequestInit = {
			method: 'GET',
			targetAddressSpace: 'local'
		};

		const req = await fetch(url, option);
		const res = await req.json();

		let limage: string[] = [];

		res.pages.forEach((i: string) => {
			console.log(i);
			limage.push(new URL(i, config.baseUrl).href);
		});

		images = limage;

		if (resume && data?.progress! > 0) {
			start = data?.progress! - 1;
		}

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

		return map;
	}

	function closePreviewModal() {
		history.back();
	}
</script>

<main class="grid place-items-center">
	<Container class="space-y-6">
		{#if loading}
			<Loading />
		{:else if hasError}
			<div>
				<p class="text-center text-red-500">Something went wrong!</p>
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
				<div class="lg:h-120 lg:w-100 bg-zinc-800 lg:shrink-0 overflow-hidden rounded-2xl relative">
					<img
						src={getImageLink(data?.arcid!).href}
						alt={data?.title}
						class="size-full object-contain"
					/>

					{#if completePercentage !== '100.00'}
						<div
							class="absolute bottom-0 left-0 h-2 bg-red-500/80"
							style={`width: ${completePercentage}%;`}
						></div>
					{/if}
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
									<span class="p-1.5 rounded-md bg-zinc-800 text-gray-200 text-xs">{v}</span>
								{/each}
							</div>
						{/each}
					</div>

					<div class="flex items-center gap-2">
						{#if data?.lastreadtime! < 1 || completePercentage === '100.00'}
							<button
								onclick={() => getAllImage()}
								class="bg-red-700 px-4 py-2 text-sm rounded-lg active:scale-98 transition-transform"
							>
								Start Reading
							</button>
						{:else}
							<div class="flex items-center gap-2">
								<button
									onclick={() => getAllImage(true)}
									class="bg-red-700 px-4 py-2 text-sm rounded-lg active:scale-98 transition-transform"
								>
									Continue
								</button>

								<button
									aria-label="start from first page"
									class="bg-zinc-800 h-full shrink-0 px-4 py-2 rounded-lg active:scale-98 transition-transform"
									onclick={() => getAllImage()}
								>
									<svg
										viewBox="0 0 24 24"
										width="17"
										height="17"
										stroke="currentColor"
										stroke-width="2"
										fill="none"
										stroke-linecap="round"
										stroke-linejoin="round"
									>
										<title>Start from page 1</title>
										<polyline points="1 4 1 10 7 10"></polyline><path
											d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"
										></path>
									</svg>
								</button>
							</div>
						{/if}
					</div>
				</div>
			</div>
		{/if}
	</Container>
</main>

{#if page.state.readerModal}
	<Preview onClose={closePreviewModal} {start} {images} updateProgress={updateProgressDebounce} />
{/if}
