<script lang="ts">
	import { useViewportScroll, useTransform, Motion } from 'svelte-motion';
	import { cn } from '$lib/utils';
	import ResponsiveImage from '$lib/components/ResponsiveImage.svelte';

	interface Props {
		images: string[];
		className?: string;
	}

	let { images, className = undefined }: Props = $props();

	let gridRef: HTMLDivElement;

	const { scrollYProgress } = useViewportScroll();

	const translateFirst = useTransform(scrollYProgress, [0, 1], [0, -200]);
	const translateSecond = useTransform(scrollYProgress, [0, 1], [0, 200]);
	const translateThird = useTransform(scrollYProgress, [0, 1], [0, -200]);

	const third = Math.ceil(images.length / 3);

	const firstPart = images.slice(0, third);
	const secondPart = images.slice(third, 2 * third);
	const thirdPart = images.slice(2 * third);
</script>

<div class={cn('w-full items-start overflow-y-auto', className)} bind:this={gridRef}>
	<div
		class="mx-auto grid max-w-5xl grid-cols-1 items-start gap-10 px-10 py-40 md:grid-cols-2 lg:grid-cols-3"
	>
		<div class="grid gap-10">
			{#each firstPart as el, idx (`grid-1${idx}`)}
				<Motion let:motion style={{ y: translateFirst }}>
					<div use:motion class="h-80 w-full overflow-hidden rounded-lg">
						<ResponsiveImage
							src={el}
							alt="Portfolio image {idx + 1}"
							width={400}
							height={400}
							class="h-full w-full"
							sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						/>
					</div>
				</Motion>
			{/each}
		</div>
		<div class="grid gap-10">
			{#each secondPart as el, idx (`grid-2${idx}`)}
				<Motion let:motion style={{ y: translateSecond }}>
					<div use:motion class="h-80 w-full overflow-hidden rounded-lg">
						<ResponsiveImage
							src={el}
							alt="Portfolio image {third + idx + 1}"
							width={400}
							height={400}
							class="h-full w-full"
							sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						/>
					</div>
				</Motion>
			{/each}
		</div>
		<div class="grid gap-10">
			{#each thirdPart as el, idx (`grid-3${idx}`)}
				<Motion let:motion style={{ y: translateThird }}>
					<div use:motion class="h-80 w-full overflow-hidden rounded-lg">
						<ResponsiveImage
							src={el}
							alt="Portfolio image {(third * 2) + idx + 1}"
							width={400}
							height={400}
							class="h-full w-full"
							sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
						/>
					</div>
				</Motion>
			{/each}
		</div>
	</div>
</div>
