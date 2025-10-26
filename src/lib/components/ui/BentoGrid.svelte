<script lang="ts">
	import { cn } from '$lib/utils';
	import BentoGridItem from './BentoGridItem.svelte';

	interface Props {
		children?: any;
		className?: string;
	}

	let { children, className = '' }: Props = $props();

	export { BentoGridItem };
</script>

<div class={cn('grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto', className)}>
	{@render children?.()}
</div>
