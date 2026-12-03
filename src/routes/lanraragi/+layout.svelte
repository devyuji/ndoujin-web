<script lang="ts">
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.ts';
	import { setContext, type Snippet } from 'svelte';

	interface PropsType {
		children: Snippet;
	}

	let { children }: PropsType = $props();

	let config = $state({
		baseUrl: localStorage.getItem('lanraragi-baseurl') ?? '',
		apiKey: localStorage.getItem('lanraragi-apikey') ?? ''
	});

	setContext(lanraragiConfigKey, config);
</script>

<svelte:head>
	<title>Lanraragi unofficial client - ndoujin</title>
</svelte:head>

<div class="text-center">
	<p>Under construction</p>
</div>

{@render children()}
