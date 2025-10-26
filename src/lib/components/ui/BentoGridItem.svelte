<script lang="ts">
	import { cn } from '$lib/utils';

	interface Props {
		className?: string;
		title?: string;
		description?: string;
		header?: any;
		icon?: any;
		children?: any;
	}

	let { className = '', title, description, header, icon, children }: Props = $props();
</script>

<div
	class={cn(
		'row-span-1 rounded-xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none p-4 dark:bg-black dark:border-white/[0.2] bg-white border border-transparent justify-between flex flex-col space-y-4',
		className
	)}
>
	{#if header}
		{@render header()}
	{/if}
	<div class="group-hover/bento:translate-x-2 transition duration-200">
		{#if icon}
			<div class="mb-2 text-neutral-600 dark:text-neutral-300">
				{@render icon()}
			</div>
		{/if}
		<div class="font-sans font-bold text-neutral-600 dark:text-neutral-200 mb-2 mt-2">
			{title}
		</div>
		<div class="font-sans font-normal text-neutral-600 text-xs dark:text-neutral-300">
			{description}
		</div>
		{#if children}
			{@render children()}
		{/if}
	</div>
</div>

<style>
	:global(.shadow-input) {
		box-shadow: 0px 2px 3px -1px rgba(0, 0, 0, 0.1),
			0px 1px 0px 0px rgba(25, 28, 33, 0.02), 0px 0px 0px 1px rgba(25, 28, 33, 0.08);
	}
</style>
