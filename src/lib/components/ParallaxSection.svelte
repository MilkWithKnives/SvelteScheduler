<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		speed?: number;
	}

	let { speed = 0.5 }: Props = $props();

	let element: HTMLDivElement;
	let offset = $state(0);

	onMount(() => {
		const handleScroll = () => {
			if (!element) return;

			const rect = element.getBoundingClientRect();
			const scrolled = window.scrollY;
			const elementTop = rect.top + scrolled;
			const elementHeight = rect.height;
			const windowHeight = window.innerHeight;

			// Calculate parallax only when element is in viewport
			if (scrolled + windowHeight > elementTop && scrolled < elementTop + elementHeight) {
				offset = (scrolled - elementTop + windowHeight) * speed;
			}
		};

		window.addEventListener('scroll', handleScroll, { passive: true });
		handleScroll(); // Initial call

		return () => window.removeEventListener('scroll', handleScroll);
	});
</script>

<div bind:this={element} class="parallax-container">
	<div class="parallax-content" style="transform: translateY({offset}px)">
		<slot />
	</div>
</div>

<style>
	.parallax-container {
		position: relative;
		overflow: hidden;
	}

	.parallax-content {
		will-change: transform;
	}
</style>
