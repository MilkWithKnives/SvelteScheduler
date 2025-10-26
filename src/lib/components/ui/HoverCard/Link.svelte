<script lang="ts">
	interface Props {
		children?: any;
		[key: string]: any;
	}

	let { children, ...props }: Props = $props();
</script>

<a class="text-neutral-700 hover:text-black dark:text-neutral-200" {...props}>
	{@render children?.()}
</a>
