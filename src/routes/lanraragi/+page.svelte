<script lang="ts">
	import Container from '#lib/components/container.svelte';
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.ts';
	import type { LanraragiConfig } from '#lib/types/lanraragi.ts';
	import { goto } from '$app/navigation';
	import { getContext } from 'svelte';

	const config = getContext<LanraragiConfig>(lanraragiConfigKey);

	let inputValues = $state({
		baseUrl: config.baseUrl,
		apiKey: config.apiKey
	});

	function submit(e: SubmitEvent) {
		e.preventDefault();

		let baseUrl = inputValues.baseUrl.trim();
		let apiKey = inputValues.apiKey.trim();

		localStorage.setItem('lanraragi-baseurl', baseUrl);
		localStorage.setItem('lanraragi-apikey', apiKey);

		config.baseUrl = baseUrl;
		config.apiKey = apiKey;

		goto('/lanraragi/app');
	}
</script>

<main class="grid place-items-center">
	<Container class="space-y-6">
		<h1>Lanraragi - Custom client build for better user experience</h1>

		<form onsubmit={submit} class="flex flex-col gap-4">
			<input
				class="p-4 rounded-lg bg-stone-900"
				type="text"
				placeholder="Enter your app url"
				bind:value={inputValues.baseUrl}
				required
			/>
			<input
				type="password"
				class="p-4 rounded-lg bg-stone-900"
				placeholder="Enter your api key"
				bind:value={inputValues.apiKey}
			/>

			<button>Save</button>
		</form>
	</Container>
</main>
