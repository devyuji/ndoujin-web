<script lang="ts">
	import type { Snippet } from 'svelte';
	import { fade } from 'svelte/transition';
	import { twMerge } from 'tailwind-merge';

	interface PropsType {
		children: Snippet;
		class?: string;
		onClose?: () => void;
		onKeyPressedClose?: boolean;
		triggerOverflowSetting?: boolean;
	}

	let {
		children,
		class: className,
		onClose = () => {},
		onKeyPressedClose = true,
		triggerOverflowSetting = true
	}: PropsType = $props();

	$effect(() => {
		if (triggerOverflowSetting) {
			document.body.style.overflow = 'hidden';

			return () => (document.body.style.overflow = 'visible');
		}
	});

	function keyPress(e: KeyboardEvent) {
		if (e.code === 'Escape') {
			if (onKeyPressedClose) {
				onClose();
			}
		}
	}
</script>

<svelte:window onkeyup={keyPress} />

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	transition:fade={{ duration: 225 }}
	onclick={onClose}
	class={twMerge(
		`fixed w-full h-full top-0 left-0 right-0 bg-black/50 backdrop-blur-sm z-10 grid place-items-center ${className}`
	)}
>
	{@render children()}
</div>
