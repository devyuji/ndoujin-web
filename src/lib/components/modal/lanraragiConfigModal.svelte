<script lang="ts">
	import { scale } from 'svelte/transition';
	import Backdrop from './backdrop.svelte';
	import { getContext } from 'svelte';
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.ts';
	import type { LanraragiConfig } from '#lib/types/lanraragi.ts';

	interface Props {
		onClose: () => void;
	}

	let { onClose }: Props = $props();

	let inputValues = $state({
		baseUrl: localStorage.getItem('lanraragi-baseurl') ?? '',
		apiKey: localStorage.getItem('lanraragi-apikey') ?? ''
	});

	let config = getContext<LanraragiConfig>(lanraragiConfigKey);

	function submit(e: SubmitEvent) {
		e.preventDefault();

		let url = inputValues.baseUrl.trim();
		let apikey = inputValues.apiKey.trim();

		localStorage.setItem('lanraragi-baseurl', url);
		localStorage.setItem('lanraragi-apikey', apikey);

		config.baseUrl = url;
		config.apiKey = apikey;

		onClose();
	}
</script>

<Backdrop onKeyPressedClose={true} {onClose}>
	<div
		transition:scale={{ start: 0.9, duration: 220 }}
		class="bg-zinc-900 rounded-lg p-4 w-9/10 sm:w-150 space-y-4"
		onclick={(e) => e.stopPropagation()}
		role="presentation"
	>
		<div class="flex justify-between">
			<div class="space-y-1">
				<h2 class="text-xl font-semibold">Connect to Lanraragi</h2>
				<p class="text-sm text-gray-400">These stay in your browser.</p>
			</div>

			<button aria-label="close modal" onclick={onClose} type="button">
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
					<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
				</svg>
			</button>
		</div>

		<form onsubmit={submit} class="flex flex-col gap-4">
			<label for="url">Server URL</label>
			<input
				type="url"
				id="url"
				bind:value={inputValues.baseUrl}
				class="p-4 rounded-lg text-sm bg-black outline-none text-gray-300 font-medium"
				placeholder="http://192.168.1.0 or https://api.lanraragi.com"
				required
			/>

			<label for="api">API</label>
			<input
				type="password"
				id="api"
				bind:value={inputValues.apiKey}
				class="p-4 rounded-lg text-sm bg-black outline-none text-gray-300 font-medium"
			/>
			<span class="text-xs text-gray-400 font-medium">
				Create one in your Lanraragi account settings.
			</span>

			<div class="flex justify-end items-center mt-5 gap-4">
				<button class="bg-zinc-800 rounded-lg px-4 py-3 text-sm" type="button" onclick={onClose}>
					Cancel
				</button>
				<button class="bg-red-700 px-4 py-3 rounded-lg text-sm">Save</button>
			</div>
		</form>
	</div>
</Backdrop>
