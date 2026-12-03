<script lang="ts">
	interface PropsType {
		image: string | URL;
		name?: string;
	}

	let { image, name }: PropsType = $props();

	let imageLoaded = $state(false);
	let errorMessage = $state('');

	let imageEle: HTMLImageElement;

	function retry() {
		errorMessage = '';
		imageLoaded = false;
		imageEle.src = '';
		imageEle.src = `${image}?timestamp=${new Date().getTime()}`;

		imageEle.onload = () => (imageLoaded = true);
	}
</script>

<div class="w-full h-full bg-zinc-900 relative">
	<div
		class={`h-60 w-full bg-zinc-900 animate-pulse grid place-items-center ${imageLoaded ? 'hidden' : ''}`}
	>
		{#if errorMessage}
			<div class="flex flex-col gap-2 items-center justify-center">
				<button aria-label="retry" onclick={retry}>
					<svg
						viewBox="0 0 24 24"
						width="24"
						height="24"
						stroke="currentColor"
						stroke-width="2"
						fill="none"
						stroke-linecap="round"
						stroke-linejoin="round"
					>
						<polyline points="23 4 23 10 17 10"></polyline><path
							d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"
						></path>
					</svg>
				</button>
				<p class="text-center text-sm">{errorMessage}</p>
			</div>
		{:else}
			<span>
				<svg
					class="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
				>
					<circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"
					></circle>
					<path
						class="opacity-75"
						fill="#ffffff"
						d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
					></path>
				</svg>
			</span>
		{/if}
	</div>
	<img
		alt={name}
		class={`w-full h-full object-contain ${imageLoaded ? '' : 'hidden'}`}
		onerror={() => (errorMessage = 'image not loaded')}
		onload={() => (imageLoaded = true)}
		src={image}
		bind:this={imageEle}
	/>
</div>
