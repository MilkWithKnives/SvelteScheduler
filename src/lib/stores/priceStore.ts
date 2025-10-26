import { writable, derived } from 'svelte/store';

export interface PriceData {
	exchange: string;
	symbol: string;
	bid: number;
	ask: number;
	volume: number;
	timestamp: number;
}

export interface ArbitrageOpportunity {
	id: string;
	buyExchange: string;
	sellExchange: string;
	symbol: string;
	buyPrice: number;
	sellPrice: number;
	profit: number;
	profitPercent: number;
	estimatedGas?: number;
	netProfit?: number;
	timestamp: number;
}

export interface BotConfig {
	minArbPercent: number;
	maxSlippage: number;
	maxGasPrice: number;
	positionSize: number;
	autoExecute: boolean;
	enabledExchanges: string[];
}

// Price feeds from all exchanges
export const prices = writable<Map<string, PriceData>>(new Map());

// Arbitrage opportunities
export const opportunities = writable<ArbitrageOpportunity[]>([]);

// Bot configuration
export const config = writable<BotConfig>({
	minArbPercent: 0.5,
	maxSlippage: 1.0,
	maxGasPrice: 50,
	positionSize: 100,
	autoExecute: false,
	enabledExchanges: ['binance', 'coinbase', 'kraken', 'uniswap']
});

// Trading history
export interface Trade {
	id: string;
	timestamp: number;
	type: 'arbitrage' | 'manual';
	buyExchange: string;
	sellExchange: string;
	symbol: string;
	buyPrice: number;
	sellPrice: number;
	amount: number;
	profit: number;
	profitPercent: number;
	gasUsed?: number;
	status: 'pending' | 'completed' | 'failed';
	txHash?: string;
}

export const tradeHistory = writable<Trade[]>([]);

// Derived stats
export const stats = derived([tradeHistory, opportunities], ([$tradeHistory, $opportunities]) => {
	const completedTrades = $tradeHistory.filter((t) => t.status === 'completed');
	const totalProfit = completedTrades.reduce((sum, t) => sum + t.profit, 0);
	const totalTrades = completedTrades.length;
	const winRate =
		totalTrades > 0
			? (completedTrades.filter((t) => t.profit > 0).length / totalTrades) * 100
			: 0;

	return {
		totalProfit,
		totalTrades,
		winRate,
		avgProfit: totalTrades > 0 ? totalProfit / totalTrades : 0,
		activeOpportunities: $opportunities.length,
		bestOpportunity: $opportunities[0] || null
	};
});
