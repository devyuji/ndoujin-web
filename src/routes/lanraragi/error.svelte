<script lang="ts">
	import LanraragiConfigModal from '#lib/components/modal/lanraragiConfigModal.svelte';
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.ts';
	import type { LanraragiConfig } from '#lib/types/lanraragi.ts';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { getContext } from 'svelte';

	let config = getContext<LanraragiConfig>(lanraragiConfigKey);
</script>

<div class="space-y-6">
	<div class="p-4 rounded-lg bg-red-800/30 w-fit">
		<svg
			viewBox="0 0 24 24"
			width="24"
			height="24"
			stroke="currentColor"
			stroke-width="2"
			fill="none"
			stroke-linecap="round"
			class="text-red-400"
		>
			<line x1="1" y1="1" x2="23" y2="23"></line><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"
			></path><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"></path><path
				d="M10.71 5.05A16 16 0 0 1 22.58 9"
			></path><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"></path><path
				d="M8.53 16.11a6 6 0 0 1 6.95 0"
			></path><line x1="12" y1="20" x2="12.01" y2="20"></line>
		</svg>
	</div>

	<div class="space-y-6 md:w-2xl">
		<h2 class="text-4xl font-semibold">Can't reach your server</h2>

		<p class="text-gray-400 font-medium">
			Ndoujin couldn't connect to your Lanraragi server. Check the details below, or change your
			configuration.
		</p>

		<div class="bg-zinc-900 p-4 rounded-lg space-y-1">
			<p class="uppercase font-medium text-gray-400 text-sm">Trying to reach</p>
			<p>{config.baseUrl}</p>
		</div>

		<div class="space-y-6">
			<h3 class="text-lg font-medium">Comman causes</h3>

			<ul class="list-disc list-inside space-y-4 text-gray-400">
				<li>The server address is wrong, or the server is offline.</li>

				<li>CORS is off. Turn it on in Admin setting, then security.</li>

				<li>You have turned on No-Fun Mode and not set API Key</li>

				<li>You're using a browser that isn't Chromium-based.</li>
			</ul>
		</div>
	</div>

	<div class="flex items-center gap-2">
		<button
			class="bg-red-700 text-sm px-4 py-3 rounded-lg active:scale-98 transition-transform"
			type="button"
			onclick={() => location.reload()}
		>
			Try again
		</button>

		<button
			type="button"
			class="text-sm"
			onclick={() => goto('', { state: { showLanraragiConfig: true } })}
		>
			Change configure
		</button>
	</div>
</div>

{#if page.state.showLanraragiConfig}
	<LanraragiConfigModal onClose={() => history.back()} />
{/if}
