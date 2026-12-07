<script lang="ts">
	import Container from './container.svelte';
</script>

<header class="grid place-items-center min-h-20">
	<Container class="flex items-center">
		<div>
			<a href="/" class="text-lg font-bold">ndoujin</a>
		</div>

		<nav class="ml-auto">
			<ul class="flex gap-4 items-center">
				<li>
					<a href="/reader">cbz reader</a>
				</li>
				<li>
					<a href="/lanraragi">lanraragi</a>
				</li>
				<li>
					<a href="/saved">saved</a>
				</li>
			</ul>
		</nav>
	</Container>
</header>
