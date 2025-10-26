<script lang="ts">
	import { DexApiService, TOKEN_PRESETS, type TokenInfo } from '$lib/services/dexApi';
	import type { Snippet } from 'svelte';

	interface Props {
		onSelect: (token: TokenInfo) => void;
		children?: Snippet;
	}

	let { onSelect }: Props = $props();

	const dexApi = new DexApiService();

	let searchQuery = $state('');
	let searchResults = $state<TokenInfo[]>([]);
	let isSearching = $state(false);
	let showResults = $state(false);
	let activeCategory = $state<'major' | 'meme' | 'defi'>('major');
	let searchTimeout: ReturnType<typeof setTimeout>;

	async function handleSearch() {
		if (searchQuery.length < 2) {
			searchResults = [];
			showResults = false;
			return;
		}

		isSearching = true;
		const results = await dexApi.searchTokens(searchQuery);
		searchResults = results.slice(0, 15);
		isSearching = false;
		showResults = true;
	}

	function debounceSearch() {
		clearTimeout(searchTimeout);
		searchTimeout = setTimeout(handleSearch, 400);
	}

	function selectToken(token: TokenInfo) {
		onSelect(token);
		searchQuery = '';
		searchResults = [];
		showResults = false;
	}

	function selectPreset(preset: any) {
		const token: TokenInfo = {
			address: preset.address,
			name: preset.name,
			symbol: preset.symbol,
			chain: preset.chain,
			price: 0,
			priceChange24h: 0,
			volume24h: 0,
			liquidity: 0,
			fdv: 0
		};
		onSelect(token);
	}
</script>

<div class="space-y-6">
	<!-- Search Input with Glassmorphism -->
	<div class="glass-card group relative overflow-hidden">
		<div class="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 transition-opacity group-hover:opacity-100"></div>
		<div class="relative flex items-center gap-3 p-4">
			<div class="text-2xl opacity-70">🔍</div>
			<input
				type="text"
				bind:value={searchQuery}
				oninput={debounceSearch}
				onfocus={() => (showResults = searchResults.length > 0)}
				placeholder="Search any token... (name, symbol, or paste contract address)"
				class="flex-1 bg-transparent text-lg text-white outline-none placeholder:text-gray-500"
			/>
			{#if isSearching}
				<div class="loading-spinner"></div>
			{/if}
		</div>
	</div>

	<!-- Search Results Dropdown -->
	{#if showResults && searchResults.length > 0}
		<div class="glass-card animate-fade-in max-h-[400px] overflow-y-auto space-y-1 p-2">
			{#each searchResults as token, i}
				<button
					onclick={() => selectToken(token)}
					class="search-result-card group w-full"
					style="animation-delay: {i * 30}ms"
					type="button"
				>
					<div class="flex-1">
						<div class="flex items-center gap-2">
							<span class="text-xl">{token.symbol.charAt(0)}</span>
							<div>
								<div class="font-semibold text-white">{token.name}</div>
								<div class="text-sm text-gray-400">{token.symbol}</div>
							</div>
						</div>
						<div class="mt-2 flex items-center gap-4 text-xs text-gray-500">
							<span class="chain-badge">{token.chain}</span>
							<span>${token.price > 0 ? token.price.toFixed(token.price < 0.01 ? 8 : 4) : 'N/A'}</span>
							<span>{token.address.slice(0, 6)}...{token.address.slice(-4)}</span>
						</div>
					</div>
					<div class="text-right">
						<div class="price-change {token.priceChange24h >= 0 ? 'positive' : 'negative'}">
							{token.priceChange24h >= 0 ? '+' : ''}{token.priceChange24h.toFixed(2)}%
						</div>
						<div class="text-xs text-gray-500">
							Vol: ${(token.volume24h / 1000000).toFixed(2)}M
						</div>
					</div>
				</button>
			{/each}
		</div>
	{/if}

	<!-- Category Tabs -->
	<div class="glass-card flex gap-2 p-2">
		<button
			onclick={() => (activeCategory = 'major')}
			class="category-tab {activeCategory === 'major' ? 'active' : ''}"
			type="button"
		>
			<span class="text-xl">₿</span>
			<span>Major</span>
		</button>
		<button
			onclick={() => (activeCategory = 'meme')}
			class="category-tab {activeCategory === 'meme' ? 'active' : ''}"
			type="button"
		>
			<span class="text-xl">🐸</span>
			<span>Meme</span>
		</button>
		<button
			onclick={() => (activeCategory = 'defi')}
			class="category-tab {activeCategory === 'defi' ? 'active' : ''}"
			type="button"
		>
			<span class="text-xl">🦄</span>
			<span>DeFi</span>
		</button>
	</div>

	<!-- Token Presets Grid -->
	<div class="bento-grid">
		{#each TOKEN_PRESETS[activeCategory] as preset, i}
			<button
				onclick={() => selectPreset(preset)}
				class="token-preset-card"
				style="animation-delay: {i * 50}ms"
				type="button"
			>
				<div class="preset-emoji">{preset.emoji}</div>
				<div class="preset-content">
					<div class="preset-name">{preset.name}</div>
					<div class="preset-symbol">{preset.symbol}</div>
					<div class="preset-chain">{preset.chain}</div>
				</div>
				<div class="preset-arrow">→</div>
			</button>
		{/each}
	</div>

	<!-- Pro Tip -->
	<div class="glass-card border-l-4 border-blue-500 p-4">
		<div class="flex items-start gap-3">
			<span class="text-2xl">💡</span>
			<div class="text-sm text-gray-300">
				<span class="font-semibold text-white">Pro Tip:</span> Search by token name, symbol, or paste
				any contract address to find arbitrage opportunities across 1,400+ DEXes on 200+ blockchains!
			</div>
		</div>
	</div>
</div>

<style>
	/* Glassmorphism Base */
	.glass-card {
		background: rgba(17, 24, 39, 0.7);
		backdrop-filter: blur(20px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 16px;
		box-shadow:
			0 8px 32px 0 rgba(0, 0, 0, 0.37),
			inset 0 1px 0 rgba(255, 255, 255, 0.05);
		transition: all 0.3s ease;
	}

	.glass-card:hover {
		border-color: rgba(255, 255, 255, 0.2);
		box-shadow:
			0 12px 48px 0 rgba(0, 0, 0, 0.5),
			inset 0 1px 0 rgba(255, 255, 255, 0.1);
	}

	/* Search Result Cards */
	.search-result-card {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
		padding: 16px;
		background: rgba(31, 41, 55, 0.5);
		border: 1px solid rgba(255, 255, 255, 0.05);
		border-radius: 12px;
		transition: all 0.2s ease;
		animation: slide-in 0.3s ease-out forwards;
		opacity: 0;
	}

	.search-result-card:hover {
		background: rgba(55, 65, 81, 0.6);
		border-color: rgba(59, 130, 246, 0.5);
		transform: translateX(4px);
	}

	/* Category Tabs */
	.category-tab {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 12px 16px;
		background: rgba(31, 41, 55, 0.5);
		border: 1px solid rgba(255, 255, 255, 0.05);
		border-radius: 10px;
		color: rgba(255, 255, 255, 0.6);
		font-weight: 600;
		transition: all 0.2s ease;
		cursor: pointer;
	}

	.category-tab:hover {
		background: rgba(55, 65, 81, 0.6);
		color: rgba(255, 255, 255, 0.9);
	}

	.category-tab.active {
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3));
		border-color: rgba(59, 130, 246, 0.5);
		color: white;
		box-shadow: 0 4px 20px rgba(59, 130, 246, 0.3);
	}

	/* Bento Grid */
	.bento-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 12px;
	}

	/* Token Preset Cards */
	.token-preset-card {
		position: relative;
		display: flex;
		align-items: center;
		gap: 12px;
		padding: 16px;
		background: linear-gradient(135deg, rgba(17, 24, 39, 0.8), rgba(31, 41, 55, 0.6));
		backdrop-filter: blur(10px);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 14px;
		overflow: hidden;
		transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
		cursor: pointer;
		animation: fade-in 0.4s ease-out forwards;
		opacity: 0;
	}

	.token-preset-card::before {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1));
		opacity: 0;
		transition: opacity 0.3s ease;
	}

	.token-preset-card:hover::before {
		opacity: 1;
	}

	.token-preset-card:hover {
		transform: translateY(-4px) scale(1.02);
		border-color: rgba(59, 130, 246, 0.5);
		box-shadow: 0 12px 40px rgba(59, 130, 246, 0.25);
	}

	.preset-emoji {
		font-size: 32px;
		filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3));
	}

	.preset-content {
		flex: 1;
		z-index: 1;
	}

	.preset-name {
		font-size: 14px;
		font-weight: 700;
		color: white;
		margin-bottom: 2px;
	}

	.preset-symbol {
		font-size: 12px;
		font-weight: 600;
		color: rgba(59, 130, 246, 1);
	}

	.preset-chain {
		font-size: 10px;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.4);
		margin-top: 4px;
	}

	.preset-arrow {
		font-size: 20px;
		color: rgba(255, 255, 255, 0.3);
		transition: all 0.3s ease;
		z-index: 1;
	}

	.token-preset-card:hover .preset-arrow {
		transform: translateX(4px);
		color: rgba(59, 130, 246, 1);
	}

	/* Chain Badge */
	.chain-badge {
		padding: 2px 8px;
		background: rgba(59, 130, 246, 0.2);
		border: 1px solid rgba(59, 130, 246, 0.3);
		border-radius: 6px;
		text-transform: uppercase;
		font-weight: 600;
		font-size: 10px;
		color: rgba(96, 165, 250, 1);
	}

	/* Price Change */
	.price-change {
		font-weight: 700;
		font-size: 16px;
	}

	.price-change.positive {
		color: #10b981;
	}

	.price-change.negative {
		color: #ef4444;
	}

	/* Loading Spinner */
	.loading-spinner {
		width: 20px;
		height: 20px;
		border: 2px solid rgba(255, 255, 255, 0.1);
		border-top-color: rgba(59, 130, 246, 1);
		border-radius: 50%;
		animation: spin 0.6s linear infinite;
	}

	/* Animations */
	@keyframes fade-in {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@keyframes slide-in {
		from {
			opacity: 0;
			transform: translateX(-10px);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}

	.animate-fade-in {
		animation: fade-in 0.3s ease-out;
	}
</style>
