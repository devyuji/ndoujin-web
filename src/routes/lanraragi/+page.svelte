<script lang="ts">
	import Container from '#lib/components/container.svelte';
	import LanraragiConfigModal from '#lib/components/modal/lanraragiConfigModal.svelte';
	import { lanraragiConfigKey } from '#lib/state/lanraragiConfig.ts';
	import type { LanraragiConfig } from '#lib/types/lanraragi.ts';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { getContext } from 'svelte';

	const config = getContext<LanraragiConfig>(lanraragiConfigKey);
</script>

<main class="grid place-items-center">
	<Container class="space-y-20">
		<section class="lg:w-3xl space-y-6">
			<h1 class="md:text-5xl text-2xl font-bold">Your Lanraragi library, made simple to read.</h1>

			<h2 class="md:text-lg text-gray-400">
				A small client for your own lanraragi server. Browse, search and read. Nothing else.
			</h2>

			<div class="space-x-4">
				{#if config.baseUrl}
					<button
						onclick={() => goto('/lanraragi/app')}
						type="button"
						class="bg-red-700 px-4 py-3 rounded-lg font-semibold text-sm active:scale-98 transition-transform"
					>
						Open library
					</button>

					<button
						onclick={() => goto('', { state: { showLanraragiConfig: true } })}
						type="button"
						class="text-red-500 font-semibold text-sm border-b border-red-500 active:scale-98 transition-transform"
					>
						Change setting
					</button>
				{:else}
					<button
						onclick={() => goto('', { state: { showLanraragiConfig: true } })}
						type="button"
						class="bg-red-700 px-4 py-3 rounded-lg font-semibold text-sm active:scale-98 transition-transform"
					>
						Connect your server
					</button>

					<button
						type="button"
						class="text-red-500 font-semibold text-sm border-b border-red-500 active:scale-98 transition-transform"
					>
						How it works
					</button>
				{/if}
			</div>

			<div class="text-gray-400 flex items-center gap-2">
				<svg
					viewBox="0 0 24 24"
					width="16"
					height="16"
					stroke="currentColor"
					stroke-width="2"
					fill="none"
					stroke-linecap="round"
					stroke-linejoin="round"
				>
					<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line
						x1="12"
						y1="8"
						x2="12.01"
						y2="8"
					></line>
				</svg>

				<p class="text-sm text-gray-400">
					Works on Chromium-based browsers only (Chrome, Edge, Brave).
				</p>
			</div>
		</section>

		<section class="space-y-6">
			<h2 class="text-2xl font-semibold">How it work</h2>

			<div class="grid md:grid-cols-3 gap-4">
				<div class="space-y-4">
					<p class="text-red-400 text-lg font-semibold">01</p>

					<h3 class="font-medium text-xl">Point it at your server</h3>
					<p class="text-sm text-gray-300">
						Add your lanraragi address and an API key. That's the whole setup.
					</p>
				</div>

				<div class="space-y-4">
					<p class="text-red-400 text-lg font-semibold">02</p>

					<h3 class="font-medium text-xl">Read without clutter</h3>
					<p class="text-sm text-gray-300">
						Your series and books, laid out plainly, with a reader that stays out of the way.
					</p>
				</div>

				<div class="space-y-4">
					<p class="text-red-400 text-lg font-semibold">03</p>

					<h3 class="font-medium text-xl">Pick up where you left off</h3>
					<p class="text-sm text-gray-300">
						Reading progress comes from your server, so it follows you across devices.
					</p>
				</div>
			</div>
		</section>

		<section class="space-y-6">
			<h2 class="text-2xl font-semibold">Features</h2>

			<div class="grid md:grid-cols-3 gap-4">
				<div class="p-4 bg-zinc-900 rounded-lg space-y-4">
					<svg
						viewBox="0 0 24 24"
						width="24"
						height="24"
						stroke="currentColor"
						stroke-width="2"
						fill="none"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="text-red-400"
					>
						<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"
						></rect><rect x="14" y="14" width="7" height="7"></rect><rect
							x="3"
							y="14"
							width="7"
							height="7"
						></rect>
					</svg>

					<h3 class="font-medium text-xl">Clean, simple and modern UI</h3>
					<p class="text-sm text-gray-300">
						A calm, unclutter interface that puts your library first
					</p>
				</div>

				<div class="p-4 bg-zinc-900 rounded-lg space-y-4">
					<svg
						viewBox="0 0 24 24"
						width="24"
						height="24"
						stroke="currentColor"
						stroke-width="2"
						fill="none"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="text-red-400"
					>
						<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path
							d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
						></path>
					</svg>

					<h3 class="font-medium text-xl">Distraction-free reader</h3>
					<p class="text-sm text-gray-300">
						Pages fill the screen, and the controls stay out of the way.
					</p>
				</div>

				<div class="p-4 bg-zinc-900 rounded-lg space-y-4">
					<svg
						viewBox="0 0 24 24"
						width="24"
						height="24"
						stroke="currentColor"
						stroke-width="2"
						fill="none"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="text-red-400"
					>
						<rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"
						></rect><rect x="14" y="14" width="7" height="7"></rect><rect
							x="3"
							y="14"
							width="7"
							height="7"
						></rect>
					</svg>

					<h3 class="font-medium text-lg">Fast search</h3>
					<p class="text-sm text-gray-300">Find any series or book across your whole library.</p>
				</div>

				<div class="p-4 bg-zinc-900 rounded-lg space-y-4">
					<svg
						viewBox="0 0 24 24"
						width="24"
						height="24"
						stroke="currentColor"
						stroke-width="2"
						fill="none"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="text-red-400"
					>
						<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path
							d="M7 11V7a5 5 0 0 1 10 0v4"
						></path>
					</svg>

					<h3 class="font-medium text-lg">Private by design</h3>
					<p class="text-sm text-gray-300">Your server address and keys stay in your browser.</p>
				</div>
			</div>
		</section>

		<section
			id="setup"
			class="flex flex-col gap-5 rounded-lg border border-[#2a2825] bg-zinc-900 p-4"
		>
			<div class="flex flex-col gap-1.5">
				<h2 class="text-[22px] font-semibold tracking-tight">Before you connect</h2>
				<p class="text-base leading-relaxed text-gray-400">
					Two quick changes on your Lanraragi server so ndoujin can reach it.
				</p>
			</div>

			<div class="flex flex-wrap gap-6">
				<div class="flex min-w-70 flex-1 gap-3.5">
					<div
						class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3a1c19] text-sm font-semibold text-[#f0786c]"
					>
						1
					</div>
					<div class="flex flex-col gap-1">
						<h3 class="text-base font-semibold">Set an admin password</h3>
						<p class="text-[15px] leading-relaxed text-gray-400">
							Make sure your admin account has a password set.
						</p>
					</div>
				</div>

				<div class="flex min-w-70 flex-1 gap-3.5">
					<div
						class="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#3a1c19] text-sm font-semibold text-[#f0786c]"
					>
						2
					</div>
					<div class="flex flex-col gap-1">
						<h3 class="text-base font-semibold">Turn on CORS</h3>
						<p class="text-[15px] leading-relaxed text-gray-400">
							Go to Admin settings, then Security, and turn on Enable CORS for the Client API
						</p>
					</div>
				</div>
			</div>
		</section>
	</Container>
</main>

{#if page.state.showLanraragiConfig}
	<LanraragiConfigModal onClose={() => history.back()} />
{/if}
