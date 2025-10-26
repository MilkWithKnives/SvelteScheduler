<script lang="ts">
	import { HoverCard, Menu, Card, Link } from '$lib/components/ui/HoverCard';

	let active = $state<string | null>(null);

	const services = [
		{
			title: 'Real Estate Photography',
			description: 'Professional property photos',
			href: '/fullscope/services#photography',
			src: '/portfolio-1.jpg'
		},
		{
			title: 'Aerial Cinematography',
			description: 'Stunning drone footage',
			href: '/fullscope/services#aerial',
			src: '/portfolio-2.jpg'
		}
	];

	const portfolio = [
		{
			title: 'Luxury Homes',
			description: 'High-end residential',
			href: '/fullscope/portfolio#luxury',
			src: '/portfolio-3.jpg'
		},
		{
			title: 'Commercial',
			description: 'Business properties',
			href: '/fullscope/portfolio#commercial',
			src: '/portfolio-4.jpg'
		}
	];
</script>

<div class="min-h-screen bg-gradient-to-br from-gray-900 to-black py-20">
	<div class="container mx-auto px-4">
		<h1 class="mb-12 text-center text-4xl font-bold text-white">Hover Card Navigation Demo</h1>

		<div class="flex justify-center">
			<Menu>
				<HoverCard bind:active item="Services">
					<div class="grid grid-cols-2 gap-4">
						{#each services as service}
							<Card
								title={service.title}
								description={service.description}
								href={service.href}
								src={service.src}
							/>
						{/each}
					</div>
				</HoverCard>

				<HoverCard bind:active item="Portfolio">
					<div class="grid grid-cols-2 gap-4">
						{#each portfolio as item}
							<Card title={item.title} description={item.description} href={item.href} src={item.src} />
						{/each}
					</div>
				</HoverCard>

				<HoverCard bind:active item="About">
					<div class="w-60 space-y-2 p-2">
						<Link href="/fullscope/about">Our Story</Link>
						<Link href="/fullscope/team">Meet the Team</Link>
						<Link href="/fullscope/careers">Careers</Link>
					</div>
				</HoverCard>

				<Link href="/fullscope/contact">Contact</Link>
			</Menu>
		</div>

		<div class="mt-12 text-center text-gray-400">
			<p>Hover over menu items to see the interactive cards!</p>
		</div>
	</div>
</div>
