<script lang="ts">
	import { getContext, tick } from 'svelte';
	import Container from '../container.svelte';
	import ImagePreview from './imagePreview.svelte';
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.ts';
	import type { LanraragiConfig } from '#lib/types/lanraragi.ts';
	import PageSlider from './pageSlider.svelte';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';

	interface Props {
		images: string[];
		start?: number;
		updateProgress?: (page: number) => void;
		onClose: () => void;
	}

	let { images, start = 0, updateProgress, onClose }: Props = $props();

	const config = getContext<LanraragiConfig>(lanraragiConfigKey);

	let totalPage = $derived(images.length);
	const imageTracking: HTMLDivElement[] = $state(new Array(totalPage));
	let index = $state(start);

	const layout: any = 'horizontal';

	// send page update
	$effect(() => {
		if (updateProgress) {
			updateProgress(index);
		}
	});

	$effect(() => {
		document.body.style.overflow = 'hidden';

		return () => {
			document.body.style.overflow = 'auto';
		};
	});

	$effect(() => {
		if (layout === 'horizontal') return;

		tick().then(() => {
			if (imageTracking[index]) {
				imageTracking[index].scrollIntoView({
					behavior: 'auto',
					block: 'start',
					inline: 'start'
				});

				console.log('scrolling into index:', index);
			}
		});
	});

	$effect(() => {
		if (layout === 'horizontal') return;

		let observation: IntersectionObserver;

		tick().then(() => {
			observation = new IntersectionObserver(
				(e) => {
					if (e[0].isIntersecting) {
						let element = e[0].target;
						let elementIndex = element.getAttribute('data-index');

						if (elementIndex) {
							index = Number.parseInt(elementIndex);
						}
					}
				},
				{
					threshold: 0.3
				}
			);

			for (let i = 0; i < images.length; i++) {
				observation.observe(imageTracking[i]);
			}
		});
	});

	function close() {
		onClose();
	}

	function next() {
		if (index === totalPage - 1) return;

		index = index + 1;
	}

	function prev() {
		if (index === 0) return;

		index = index - 1;
	}

	function keyPressed(e: KeyboardEvent) {
		const key = e.key;

		switch (key) {
			case 'Q':
			case 'q':
			case 'Escape':
				close();
				break;

			case 'D':
			case 'd':
			case 'ArrowRight':
				next();
				break;

			case 'A':
			case 'a':
			case 'ArrowLeft':
				prev();
				break;
		}
	}

	function openPageSlider() {
		goto('', {
			state: {
				readerModal: true,
				showPageSlider: true
			}
		});
	}
</script>

{#snippet grid()}
	{#each [images[index]] as image (index)}
		<div class="relative">
			<ImagePreview {image} name="" />

			<div class="absolute inset-0 z-20 size-full grid grid-cols-2">
				<button
					tabindex="-1"
					onclick={prev}
					class="bg-transparent"
					aria-label="previous"
					type="button"
				></button>

				<button tabindex="-1" onclick={next} class="bg-transparent" aria-label="next" type="button"
				></button>
			</div>
		</div>
	{/each}
{/snippet}

{#snippet list(gap: number = 0)}
	<div class="grid" style={`gap: ${gap}px`}>
		{#each images as image, index (index)}
			<div bind:this={imageTracking[index]} data-index={index} class="grid place-items-center">
				<ImagePreview {image} />
			</div>
		{/each}
	</div>
{/snippet}

<svelte:window onkeydown={keyPressed} />

<div class="fixed inset-0 z-10 size-full bg-stone-900 flex flex-col items-center">
	<Container class="relative h-full p-0 flex flex-col items-center justify-center">
		<!-------------------------------- menu  ------------------------------------>
		<div class="flex gap-2 items-center w-full p-2">
			<button type="button" aria-label="setting">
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
					<title>setting</title>
					<circle cx="12" cy="12" r="3"></circle><path
						d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
					></path>
				</svg>
			</button>

			<div class="flex items-center gap-4 ml-auto">
				<button
					onclick={() => (index = 0)}
					aria-label="first page"
					class="active:scale-96 transition-transform"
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
						<title>first page</title>
						<polyline points="11 17 6 12 11 7"></polyline><polyline points="18 17 13 12 18 7"
						></polyline>
					</svg>
				</button>

				<button onclick={openPageSlider} class="ml-auto text-sm">{index + 1} / {totalPage}</button>

				<button
					onclick={() => (index = totalPage - 1)}
					aria-label="last page"
					class="active:scale-96 transition-transform"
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
						<title>last page</title>
						<polyline points="13 17 18 12 13 7"></polyline><polyline points="6 17 11 12 6 7"
						></polyline>
					</svg>
				</button>
			</div>

			<button class="ml-auto active:scale-96 transition-transform" type="button" onclick={close}>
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
					<title>close</title>
					<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
				</svg>
			</button>
		</div>

		<div class="relative grid h-full w-full overflow-y-auto">
			{#if layout === 'vertical'}
				{@render list()}
			{:else}
				{@render grid()}
			{/if}
		</div>
	</Container>
</div>

<!---------------- floating page slider --------------->
{#if page.state.showPageSlider}
	<PageSlider bind:index {totalPage} />
{/if}
