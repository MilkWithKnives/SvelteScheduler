<script lang="ts">
	import { onMount } from 'svelte';

	interface Props {
		delay?: number;
		duration?: number;
		threshold?: number;
		once?: boolean;
	}

	let { delay = 0, duration = 800, threshold = 0.1, once = true }: Props = $props();

	let element: HTMLDivElement;
	let isVisible = $state(false);

	onMount(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setTimeout(() => {
							isVisible = true;
						}, delay);

						if (once) {
							observer.unobserve(element);
						}
					} else if (!once) {
						isVisible = false;
					}
				});
			},
			{ threshold }
		);

		observer.observe(element);

		return () => observer.disconnect();
	});
</script>

<div
	bind:this={element}
	class="scroll-reveal"
	class:visible={isVisible}
	style="--duration: {duration}ms; --delay: {delay}ms;"
>
	<slot />
</div>

<style>
	.scroll-reveal {
		opacity: 0;
		transform: translateY(40px);
		transition:
			opacity var(--duration) cubic-bezier(0.16, 1, 0.3, 1),
			transform var(--duration) cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: var(--delay);
	}

	.scroll-reveal.visible {
		opacity: 1;
		transform: translateY(0);
	}
</style>
