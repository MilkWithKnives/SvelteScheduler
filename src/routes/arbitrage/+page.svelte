<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import TokenSearch from '$lib/components/TokenSearch.svelte';
	import { DexApiService, type TokenInfo, type Pool } from '$lib/services/dexApi';
	import { walletState, walletService } from '$lib/stores/walletStore';
	import { config, tradeHistory, type Trade } from '$lib/stores/priceStore';

	const dexApi = new DexApiService();

	let selectedToken = $state<TokenInfo | null>(null);
	let tokenPools = $state<Pool[]>([]);
	let arbitrageOpps = $state<{ buyPool: Pool; sellPool: Pool; profit: number; profitPercent: number }[]>([]);
	let isLoadingPools = $state(false);
	let showConfig = $state(false);
	let showHistory = $state(false);
	let showTokenSearch = $state(true);
	let isConnecting = $state(false);
	let notification = $state<{ type: 'success' | 'error'; message: string } | null>(null);
	let refreshInterval: ReturnType<typeof setInterval>;
	let stats = $state({
		totalProfit: 0,
		totalTrades: 0,
		winRate: 0,
		bestOpp: null as any
	});

	async function handleTokenSelect(token: TokenInfo) {
		selectedToken = token;
		showTokenSearch = false;
		await loadTokenPools();
	}

	async function loadTokenPools() {
		if (!selectedToken) return;

		isLoadingPools = true;
		try {
			const pools = await dexApi.getTokenPools(selectedToken.chain, selectedToken.address);
			tokenPools = pools.filter(p => p.liquidity > 1000 && p.volume24h > 100); // Filter low liquidity pools

			findArbitrageOpportunities();
		} catch (error) {
			console.error('Failed to load pools:', error);
			showNotification('error', 'Failed to load token data');
		} finally {
			isLoadingPools = false;
		}
	}

	function findArbitrageOpportunities() {
		if (tokenPools.length < 2) {
			arbitrageOpps = [];
			return;
		}

		const opps: typeof arbitrageOpps = [];

		tokenPools.forEach(buyPool => {
			tokenPools.forEach(sellPool => {
				if (buyPool.address === sellPool.address || buyPool.dex === sellPool.dex) return;

				const buyPrice = parseFloat(buyPool.priceUsd);
				const sellPrice = parseFloat(sellPool.priceUsd);

				if (!buyPrice || !sellPrice || buyPrice <= 0 || sellPrice <= 0) return;

				const profit = sellPrice - buyPrice;
				const profitPercent = (profit / buyPrice) * 100;

				// Estimate gas (higher for DEX)
				const estimatedGas = 30; // ~$30 average for DEX swaps
				const netProfit = profit * $config.positionSize - estimatedGas;
				const netProfitPercent = (netProfit / (buyPrice * $config.positionSize)) * 100;

				if (netProfitPercent >= $config.minArbPercent) {
					opps.push({
						buyPool,
						sellPool,
						profit: netProfit,
						profitPercent: netProfitPercent
					});
				}
			});
		});

		arbitrageOpps = opps.sort((a, b) => b.profit - a.profit);
		updateStats();
	}

	function updateStats() {
		const completedTrades = $tradeHistory.filter((t: Trade) => t.status === 'completed');
		stats = {
			totalProfit: completedTrades.reduce((sum: number, t: Trade) => sum + t.profit, 0),
			totalTrades: completedTrades.length,
			winRate: completedTrades.length > 0
				? (completedTrades.filter((t: Trade) => t.profit > 0).length / completedTrades.length) * 100
				: 0,
			bestOpp: arbitrageOpps[0] || null
		};
	}

	async function executeTrade(opp: typeof arbitrageOpps[0]) {
		if (!$walletState.isConnected) {
			showNotification('error', 'Please connect your wallet first');
			return;
		}

		if (!selectedToken) return;

		const trade: Trade = {
			id: `trade-${Date.now()}`,
			timestamp: Date.now(),
			type: 'arbitrage',
			buyExchange: `${opp.buyPool.dex} (${opp.buyPool.chain})`,
			sellExchange: `${opp.sellPool.dex} (${opp.sellPool.chain})`,
			symbol: selectedToken.symbol,
			buyPrice: parseFloat(opp.buyPool.priceUsd),
			sellPrice: parseFloat(opp.sellPool.priceUsd),
			amount: $config.positionSize,
			profit: opp.profit,
			profitPercent: opp.profitPercent,
			gasUsed: 30,
			status: 'pending'
		};

		tradeHistory.update(history => [trade, ...history]);

		showNotification(
			'success',
			`Trade initiated: Buy on ${opp.buyPool.dex} → Sell on ${opp.sellPool.dex}`
		);

		// Simulate trade execution (replace with actual swap calls)
		setTimeout(() => {
			tradeHistory.update(history =>
				history.map((t: Trade) =>
					t.id === trade.id
						? { ...t, status: 'completed', txHash: '0x' + Math.random().toString(16).slice(2) }
						: t
				)
			);
			showNotification('success', `Trade completed! Profit: $${opp.profit.toFixed(2)}`);
			updateStats();
		}, 2000);
	}

	async function connectWallet() {
		isConnecting = true;
		try {
			await walletService.connect();
			showNotification('success', `Connected: ${$walletState.address?.slice(0, 6)}...${$walletState.address?.slice(-4)}`);
		} catch (error) {
			showNotification('error', 'Failed to connect wallet. Please install MetaMask.');
		} finally {
			isConnecting = false;
		}
	}

	function disconnectWallet() {
		walletService.disconnect();
		showNotification('success', 'Wallet disconnected');
	}

	function showNotification(type: 'success' | 'error', message: string) {
		notification = { type, message };
		setTimeout(() => (notification = null), 5000);
	}

	function formatPrice(price: number) {
		if (price < 0.000001) return price.toExponential(2);
		if (price < 0.01) return price.toFixed(8);
		if (price < 1) return price.toFixed(6);
		return price.toFixed(4);
	}

	onMount(() => {
		// Auto-refresh pools every 10 seconds
		refreshInterval = setInterval(() => {
			if (selectedToken && !showTokenSearch) {
				loadTokenPools();
			}
		}, 10000);
	});

	onDestroy(() => {
		if (refreshInterval) clearInterval(refreshInterval);
	});
</script>

<div class="bg-gray-900 p-4 text-white">
	<div class="mx-auto max-w-[1920px]">
		<!-- Notification Toast -->
		{#if notification}
			<div
				class="fixed right-4 top-20 z-50 animate-slide-in rounded-lg px-6 py-4 shadow-2xl {notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'}"
			>
				<p class="font-semibold">{notification.message}</p>
			</div>
		{/if}

		<!-- Header -->
		<div class="mb-6 flex flex-wrap items-center justify-between gap-4">
			<div class="flex items-center gap-4">
				<h1 class="text-3xl font-bold">🚀 Meme Coin Arbitrage Bot</h1>
				<div class="flex items-center gap-2">
					<div class="h-3 w-3 animate-pulse rounded-full bg-green-500"></div>
					<span class="text-sm text-gray-400">Live DEX Data</span>
				</div>
			</div>

			<div class="flex items-center gap-3">
				{#if selectedToken}
					<button
						onclick={() => { showTokenSearch = true; selectedToken = null; }}
						class="rounded-lg bg-gray-800 px-4 py-2 ring-2 ring-gray-700 hover:bg-gray-700"
						type="button"
					>
						🔄 Change Token
					</button>
				{/if}

				<button
					onclick={() => (showConfig = !showConfig)}
					class="rounded-lg bg-gray-800 px-4 py-2 ring-2 ring-gray-700 hover:bg-gray-700"
					type="button"
				>
					⚙️ Config
				</button>

				<button
					onclick={() => (showHistory = !showHistory)}
					class="rounded-lg bg-gray-800 px-4 py-2 ring-2 ring-gray-700 hover:bg-gray-700"
					type="button"
				>
					📊 History ({$tradeHistory.length})
				</button>

				{#if $walletState.isConnected}
					<button
						onclick={disconnectWallet}
						class="rounded-lg bg-green-600 px-4 py-2 font-semibold hover:bg-green-700"
						type="button"
					>
						🔗 {$walletState.address?.slice(0, 6)}...{$walletState.address?.slice(-4)}
					</button>
				{:else}
					<button
						onclick={connectWallet}
						disabled={isConnecting}
						class="rounded-lg bg-blue-600 px-4 py-2 font-semibold hover:bg-blue-700 disabled:opacity-50"
						type="button"
					>
						{isConnecting ? '⏳ Connecting...' : '🔗 Connect Wallet'}
					</button>
				{/if}
			</div>
		</div>

		<!-- Token Search -->
		{#if showTokenSearch}
			<div class="mb-6 rounded-lg bg-gray-800 p-8 shadow-xl ring-1 ring-gray-700">
				<h2 class="mb-6 text-2xl font-bold">🔍 Search Any Token to Trade</h2>
				<TokenSearch onSelect={handleTokenSelect} />
			</div>
		{:else if selectedToken}
			<!-- Selected Token Info -->
			<div class="mb-6 rounded-lg bg-gradient-to-br from-purple-900 to-blue-900 p-6 shadow-xl">
				<div class="flex items-center justify-between">
					<div>
						<h2 class="text-3xl font-bold">{selectedToken.name} ({selectedToken.symbol})</h2>
						<div class="mt-2 text-sm text-gray-300">
							Chain: <span class="font-semibold uppercase">{selectedToken.chain}</span> •
							Address: {selectedToken.address.slice(0, 6)}...{selectedToken.address.slice(-4)}
						</div>
					</div>
					<div class="text-right">
						<div class="text-4xl font-bold">${formatPrice(selectedToken.price)}</div>
						<div class="mt-1 text-xl {selectedToken.priceChange24h >= 0 ? 'text-green-400' : 'text-red-400'}">
							{selectedToken.priceChange24h >= 0 ? '+' : ''}{selectedToken.priceChange24h.toFixed(2)}% 24h
						</div>
					</div>
				</div>
			</div>

			<!-- Stats -->
			<div class="mb-6 grid gap-4 lg:grid-cols-4">
				<div class="rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 p-4 shadow-xl">
					<div class="text-sm text-blue-200">Active Opportunities</div>
					<div class="text-3xl font-bold">{arbitrageOpps.length}</div>
				</div>

				<div class="rounded-lg bg-gradient-to-br from-green-600 to-green-700 p-4 shadow-xl">
					<div class="text-sm text-green-200">Total Profit</div>
					<div class="text-3xl font-bold">${stats.totalProfit.toFixed(2)}</div>
				</div>

				<div class="rounded-lg bg-gradient-to-br from-purple-600 to-purple-700 p-4 shadow-xl">
					<div class="text-sm text-purple-200">Total Trades</div>
					<div class="text-3xl font-bold">{stats.totalTrades}</div>
				</div>

				<div class="rounded-lg bg-gradient-to-br from-pink-600 to-pink-700 p-4 shadow-xl">
					<div class="text-sm text-pink-200">Best Opportunity</div>
					<div class="text-3xl font-bold">
						{stats.bestOpp ? `+${stats.bestOpp.profitPercent.toFixed(2)}%` : 'N/A'}
					</div>
				</div>
			</div>

			<!-- Config Panel -->
			{#if showConfig}
				<div class="mb-6 rounded-lg bg-gray-800 p-6 shadow-xl ring-1 ring-gray-700">
					<h2 class="mb-4 text-2xl font-bold">⚙️ Bot Configuration</h2>
					<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						<div>
							<label for="minArb" class="mb-2 block text-sm font-semibold text-gray-300">Min Arbitrage %</label>
							<input
								id="minArb"
								type="number"
								bind:value={$config.minArbPercent}
								step="0.1"
								class="w-full rounded-lg bg-gray-900 px-4 py-2 text-white ring-2 ring-gray-700 focus:ring-blue-500"
							/>
						</div>

						<div>
							<label for="maxSlip" class="mb-2 block text-sm font-semibold text-gray-300">Max Slippage %</label>
							<input
								id="maxSlip"
								type="number"
								bind:value={$config.maxSlippage}
								step="0.1"
								class="w-full rounded-lg bg-gray-900 px-4 py-2 text-white ring-2 ring-gray-700 focus:ring-blue-500"
							/>
						</div>

						<div>
							<label for="posSize" class="mb-2 block text-sm font-semibold text-gray-300">Position Size (USD)</label>
							<input
								id="posSize"
								type="number"
								bind:value={$config.positionSize}
								step="10"
								class="w-full rounded-lg bg-gray-900 px-4 py-2 text-white ring-2 ring-gray-700 focus:ring-blue-500"
							/>
						</div>
					</div>
				</div>
			{/if}

			<!-- Trade History -->
			{#if showHistory}
				<div class="mb-6 rounded-lg bg-gray-800 p-6 shadow-xl ring-1 ring-gray-700">
					<h2 class="mb-4 text-2xl font-bold">📊 Trade History</h2>
					<div class="max-h-96 space-y-2 overflow-y-auto">
						{#each $tradeHistory.slice(0, 20) as trade}
							<div class="flex items-center justify-between rounded-lg bg-gray-900 p-4">
								<div class="flex items-center gap-4">
									<div
										class="h-8 w-8 rounded-full {trade.status === 'completed' ? 'bg-green-500' : trade.status === 'failed' ? 'bg-red-500' : 'bg-yellow-500'} flex items-center justify-center text-sm font-bold"
									>
										{trade.status === 'completed' ? '✓' : trade.status === 'failed' ? '✗' : '⏳'}
									</div>
									<div>
										<div class="font-semibold">
											{trade.symbol} | {trade.buyExchange} → {trade.sellExchange}
										</div>
										<div class="text-sm text-gray-400">
											{new Date(trade.timestamp).toLocaleTimeString()}
										</div>
									</div>
								</div>
								<div class="text-right">
									<div class="text-xl font-bold text-green-400">
										+${trade.profit.toFixed(2)}
									</div>
									<div class="text-sm text-gray-400">{trade.profitPercent.toFixed(2)}%</div>
								</div>
							</div>
						{/each}
					</div>
				</div>
			{/if}

			<!-- Liquidity Pools -->
			<div class="mb-6 rounded-lg bg-gray-800 p-6 shadow-xl ring-1 ring-gray-700">
				<div class="mb-4 flex items-center justify-between">
					<h2 class="text-2xl font-bold">💧 Liquidity Pools ({tokenPools.length})</h2>
					{#if isLoadingPools}
						<div class="h-6 w-6 animate-spin rounded-full border-2 border-gray-500 border-t-blue-500"></div>
					{/if}
				</div>

				{#if tokenPools.length === 0}
					<div class="py-12 text-center text-gray-500">
						{isLoadingPools ? 'Loading pools...' : 'No pools found'}
					</div>
				{:else}
					<div class="grid gap-4 lg:grid-cols-2">
						{#each tokenPools.slice(0, 10) as pool}
							<div class="rounded-lg bg-gray-900 p-4">
								<div class="mb-2 flex items-center justify-between">
									<div class="font-semibold uppercase text-purple-400">{pool.dex}</div>
									<div class="text-sm text-gray-400">{pool.chain}</div>
								</div>
								<div class="text-lg font-bold">{pool.name}</div>
								<div class="mt-2 grid grid-cols-2 gap-2 text-sm">
									<div>
										<div class="text-gray-400">Price</div>
										<div class="font-mono">${formatPrice(parseFloat(pool.priceUsd))}</div>
									</div>
									<div>
										<div class="text-gray-400">Liquidity</div>
										<div class="font-mono">${(pool.liquidity / 1000).toFixed(1)}K</div>
									</div>
									<div>
										<div class="text-gray-400">24h Volume</div>
										<div class="font-mono">${(pool.volume24h / 1000).toFixed(1)}K</div>
									</div>
									<div>
										<div class="text-gray-400">Chain</div>
										<div class="font-mono uppercase">{pool.chain}</div>
									</div>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</div>

			<!-- Arbitrage Opportunities -->
			<div class="rounded-lg bg-gray-800 p-6 shadow-xl ring-1 ring-gray-700">
				<h2 class="mb-4 text-2xl font-bold">🎯 Live Arbitrage Opportunities</h2>

				{#if arbitrageOpps.length === 0}
					<div class="py-12 text-center">
						<div class="mb-4 text-6xl">🔍</div>
						<div class="text-xl text-gray-500">
							{tokenPools.length < 2 ? 'Need at least 2 pools to find arbitrage' : 'No profitable opportunities found'}
						</div>
						<div class="mt-2 text-sm text-gray-600">
							Try lowering "Min Arbitrage %" in config or wait for price movements
						</div>
					</div>
				{:else}
					<div class="space-y-3">
						{#each arbitrageOpps.slice(0, 10) as opp, i}
							<div
								class="flex items-center justify-between rounded-lg bg-gradient-to-r from-gray-900 to-gray-850 p-4 transition-all hover:ring-2 hover:ring-green-500"
							>
								<div class="flex items-center gap-4">
									<div
										class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-green-500 to-green-600 text-lg font-bold text-white shadow-lg"
									>
										{i + 1}
									</div>

									<div>
										<div class="mb-1 text-lg font-semibold">
											<span class="text-green-400">Buy</span>
											on <span class="text-blue-400">{opp.buyPool.dex}</span>
											<span class="mx-2 text-gray-500">→</span>
											<span class="text-red-400">Sell</span>
											on <span class="text-purple-400">{opp.sellPool.dex}</span>
										</div>
										<div class="flex gap-4 text-sm text-gray-400">
											<span>Buy: ${formatPrice(parseFloat(opp.buyPool.priceUsd))}</span>
											<span>Sell: ${formatPrice(parseFloat(opp.sellPool.priceUsd))}</span>
											<span>Gas: ~$30</span>
										</div>
									</div>
								</div>

								<div class="flex items-center gap-4">
									<div class="text-right">
										<div class="text-3xl font-bold text-green-400">
											+{opp.profitPercent.toFixed(2)}%
										</div>
										<div class="text-sm font-semibold text-gray-400">
											Net: ${opp.profit.toFixed(2)}
										</div>
									</div>

									<button
										onclick={() => executeTrade(opp)}
										disabled={!$walletState.isConnected}
										class="rounded-lg bg-gradient-to-r from-green-500 to-green-600 px-6 py-3 font-bold text-white shadow-lg transition-all hover:from-green-600 hover:to-green-700 active:scale-95 disabled:opacity-50"
										type="button"
									>
										Execute
									</button>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</div>
		{/if}
	</div>
</div>

<style>
	@keyframes slide-in {
		from {
			transform: translateX(100%);
			opacity: 0;
		}
		to {
			transform: translateX(0);
			opacity: 1;
		}
	}

	.animate-slide-in {
		animation: slide-in 0.3s ease-out;
	}

	.bg-gray-850 {
		background-color: #1a1d29;
	}
</style>
