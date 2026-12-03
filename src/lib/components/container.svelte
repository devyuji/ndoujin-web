<script lang="ts">
	import type { Snippet } from 'svelte';
	import { twMerge } from 'tailwind-merge';

	interface PropsType {
		children: Snippet;
		class?: string;
	}

	let { children, class: className }: PropsType = $props();
</script>

<div class={twMerge(`xl:w-300 p-6 w-full ${className}`)}>
	{@render children()}
</div>
