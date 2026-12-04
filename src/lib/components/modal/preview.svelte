<script lang="ts">
	import { getContext } from 'svelte';
	import Container from '../container.svelte';
	import ImagePreview from './imagePreview.svelte';
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.ts';
	import type { LanraragiConfig } from '#lib/types/lanraragi.ts';
	import Slider from '../slider.svelte';
	import { fly, scale } from 'svelte/transition';
	import PageSlider from './pageSlider.svelte';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';

	interface Props {
		images: string[];
	}

	let { images }: Props = $props();

	let totalPage = $derived(images.length);

	const config = getContext<LanraragiConfig>(lanraragiConfigKey);

	let index = $state(0);
	let showFloatingMenu = $state(false);
	let showReadingModeOption = $state(false);
	let showSlider = $state(false);

	let floatingMenuTimeout: number | null = null;
	let bodyEle: HTMLDivElement;

	$effect(() => {
		const click = () => {
			if (showReadingModeOption) showReadingModeOption = false;
		};

		setTimeout(() => {
			bodyEle.addEventListener('click', click);
		});

		return () => {
			bodyEle.removeEventListener('click', click);
		};
	});

	$effect(() => {
		document.body.style.overflow = 'hidden';

		return () => {
			document.body.style.overflow = 'auto';
		};
	});

	function close() {
		history.back();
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

<svelte:window onkeydown={keyPressed} />

<div
	bind:this={bodyEle}
	class="fixed inset-0 z-10 size-full bg-stone-900 flex flex-col items-center"
>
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
			{#each [images[index]] as image (index)}
				<div class="relative">
					<ImagePreview image={new URL(image, config.baseUrl)} name="" />

					<div class="absolute inset-0 z-20 size-full grid grid-cols-2">
						<button
							tabindex="-1"
							onclick={prev}
							class="bg-transparent"
							aria-label="previous"
							type="button"
						></button>

						<button
							tabindex="-1"
							onclick={next}
							class="bg-transparent"
							aria-label="next"
							type="button"
						></button>
					</div>
				</div>
			{/each}
		</div>

		<!---------------- floating menu --------------->
		{#if page.state.showPageSlider}
			<PageSlider bind:index {totalPage} />
		{/if}
	</Container>
</div>
