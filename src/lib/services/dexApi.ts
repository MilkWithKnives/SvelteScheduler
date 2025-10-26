// GeckoTerminal API for real-time DEX prices across all chains
export interface TokenInfo {
	address: string;
	name: string;
	symbol: string;
	chain: string;
	price: number;
	priceChange24h: number;
	volume24h: number;
	liquidity: number;
	fdv: number;
}

export interface Pool {
	address: string;
	name: string;
	baseToken: { address: string; symbol: string };
	quoteToken: { address: string; symbol: string };
	priceUsd: string;
	volume24h: number;
	liquidity: number;
	dex: string;
	chain: string;
}

export class DexApiService {
	private baseUrl = 'https://api.geckoterminal.com/api/v2';

	// Search tokens across all chains
	async searchTokens(query: string): Promise<TokenInfo[]> {
		try {
			const response = await fetch(`${this.baseUrl}/search/pools?query=${encodeURIComponent(query)}&page=1`);

			if (!response.ok) {
				console.error('GeckoTerminal search error:', response.statusText);
				return [];
			}

			const data = await response.json();
			const tokens: TokenInfo[] = [];
			const seenAddresses = new Set<string>();

			// Extract unique tokens from pools
			data.data?.forEach((pool: any) => {
				const baseToken = pool.attributes.base_token;
				if (baseToken && !seenAddresses.has(baseToken.address)) {
					seenAddresses.add(baseToken.address);
					tokens.push({
						address: baseToken.address,
						name: baseToken.name,
						symbol: baseToken.symbol,
						chain: pool.relationships.network.data.id.split('_')[0],
						price: parseFloat(pool.attributes.base_token_price_usd || '0'),
						priceChange24h: parseFloat(pool.attributes.price_change_percentage?.h24 || '0'),
						volume24h: parseFloat(pool.attributes.volume_usd?.h24 || '0'),
						liquidity: parseFloat(pool.attributes.reserve_in_usd || '0'),
						fdv: parseFloat(pool.attributes.fdv_usd || '0')
					});
				}
			});

			return tokens;
		} catch (error) {
			console.error('Failed to search tokens:', error);
			return [];
		}
	}

	// Get token price from specific network
	async getTokenPrice(network: string, tokenAddress: string): Promise<TokenInfo | null> {
		try {
			const response = await fetch(
				`${this.baseUrl}/networks/${network}/tokens/${tokenAddress}`
			);

			if (!response.ok) {
				console.error('GeckoTerminal token price error:', response.statusText);
				return null;
			}

			const data = await response.json();
			const token = data.data?.attributes;

			if (!token) return null;

			return {
				address: tokenAddress,
				name: token.name,
				symbol: token.symbol,
				chain: network,
				price: parseFloat(token.price_usd || '0'),
				priceChange24h: parseFloat(token.price_change_percentage?.h24 || '0'),
				volume24h: parseFloat(token.volume_usd?.h24 || '0'),
				liquidity: parseFloat(token.reserve_in_usd || '0'),
				fdv: parseFloat(token.fdv_usd || '0')
			};
		} catch (error) {
			console.error('Failed to fetch token price:', error);
			return null;
		}
	}

	// Get pools for a token to find arbitrage across DEXes
	async getTokenPools(network: string, tokenAddress: string): Promise<Pool[]> {
		try {
			const response = await fetch(
				`${this.baseUrl}/networks/${network}/tokens/${tokenAddress}/pools?page=1`
			);

			if (!response.ok) {
				console.error('GeckoTerminal pools error:', response.statusText);
				return [];
			}

			const data = await response.json();
			const pools: Pool[] = [];

			data.data?.forEach((pool: any) => {
				const attrs = pool.attributes;
				pools.push({
					address: pool.id.split('_')[1],
					name: attrs.name,
					baseToken: {
						address: attrs.base_token.address,
						symbol: attrs.base_token.symbol
					},
					quoteToken: {
						address: attrs.quote_token.address,
						symbol: attrs.quote_token.symbol
					},
					priceUsd: attrs.base_token_price_usd,
					volume24h: parseFloat(attrs.volume_usd?.h24 || '0'),
					liquidity: parseFloat(attrs.reserve_in_usd || '0'),
					dex: attrs.dex_id,
					chain: network
				});
			});

			return pools.sort((a, b) => b.volume24h - a.volume24h);
		} catch (error) {
			console.error('Failed to fetch token pools:', error);
			return [];
		}
	}

	// Get trending pools across all chains
	async getTrendingPools(network?: string): Promise<Pool[]> {
		try {
			const url = network
				? `${this.baseUrl}/networks/${network}/trending_pools`
				: `${this.baseUrl}/networks/trending_pools`;

			const response = await fetch(url);

			if (!response.ok) {
				console.error('GeckoTerminal trending error:', response.statusText);
				return [];
			}

			const data = await response.json();
			const pools: Pool[] = [];

			data.data?.forEach((pool: any) => {
				const attrs = pool.attributes;
				pools.push({
					address: pool.id.split('_')[1],
					name: attrs.name,
					baseToken: {
						address: attrs.base_token.address,
						symbol: attrs.base_token.symbol
					},
					quoteToken: {
						address: attrs.quote_token.address,
						symbol: attrs.quote_token.symbol
					},
					priceUsd: attrs.base_token_price_usd,
					volume24h: parseFloat(attrs.volume_usd?.h24 || '0'),
					liquidity: parseFloat(attrs.reserve_in_usd || '0'),
					dex: attrs.dex_id,
					chain: pool.relationships.network.data.id.split('_')[0]
				});
			});

			return pools;
		} catch (error) {
			console.error('Failed to fetch trending pools:', error);
			return [];
		}
	}

	// Get supported networks
	async getNetworks() {
		try {
			const response = await fetch(`${this.baseUrl}/networks?page=1`);
			if (!response.ok) return [];

			const data = await response.json();
			return data.data?.map((network: any) => ({
				id: network.id,
				name: network.attributes.name
			})) || [];
		} catch (error) {
			console.error('Failed to fetch networks:', error);
			return [];
		}
	}
}

// Popular token presets - Major Cryptos + Meme Coins
export const TOKEN_PRESETS = {
	major: [
		{
			name: 'Bitcoin',
			symbol: 'WBTC',
			address: '0x2260fac5e5542a773aa44fbcfedf7c193bc2c599',
			chain: 'eth',
			emoji: '₿',
			category: 'major'
		},
		{
			name: 'Ethereum',
			symbol: 'ETH',
			address: '0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2',
			chain: 'eth',
			emoji: '◆',
			category: 'major'
		},
		{
			name: 'Solana',
			symbol: 'SOL',
			address: 'So11111111111111111111111111111111111111112',
			chain: 'solana',
			emoji: '◎',
			category: 'major'
		},
		{
			name: 'BNB',
			symbol: 'BNB',
			address: '0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c',
			chain: 'bsc',
			emoji: '🔶',
			category: 'major'
		},
		{
			name: 'USDT',
			symbol: 'USDT',
			address: '0xdac17f958d2ee523a2206206994597c13d831ec7',
			chain: 'eth',
			emoji: '💵',
			category: 'major'
		},
		{
			name: 'USDC',
			symbol: 'USDC',
			address: '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48',
			chain: 'eth',
			emoji: '💲',
			category: 'major'
		}
	],
	meme: [
		{
			name: 'PEPE',
			symbol: 'PEPE',
			address: '0x6982508145454ce325ddbe47a25d4ec3d2311933',
			chain: 'eth',
			emoji: '🐸',
			category: 'meme'
		},
		{
			name: 'Shiba Inu',
			symbol: 'SHIB',
			address: '0x95ad61b0a150d79219dcf64e1e6cc01f0b64c4ce',
			chain: 'eth',
			emoji: '🐕',
			category: 'meme'
		},
		{
			name: 'Dogecoin',
			symbol: 'DOGE',
			address: 'DCto5ZLRFoDiivQ6Pi3nWXEXNGyB3N1GGkEK9xRmBRCW',
			chain: 'solana',
			emoji: '🐶',
			category: 'meme'
		},
		{
			name: 'Bonk',
			symbol: 'BONK',
			address: 'DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263',
			chain: 'solana',
			emoji: '🦴',
			category: 'meme'
		},
		{
			name: 'dogwifhat',
			symbol: 'WIF',
			address: 'EKpQGSJtjMFqKZ9KQanSqYXRcF8fBopzLHYxdM65zcjm',
			chain: 'solana',
			emoji: '🧢',
			category: 'meme'
		},
		{
			name: 'FLOKI',
			symbol: 'FLOKI',
			address: '0xcf0c122c6b73ff809c693db761e7baebe62b6a2e',
			chain: 'eth',
			emoji: '🐺',
			category: 'meme'
		}
	],
	defi: [
		{
			name: 'Uniswap',
			symbol: 'UNI',
			address: '0x1f9840a85d5af5bf1d1762f925bdaddc4201f984',
			chain: 'eth',
			emoji: '🦄',
			category: 'defi'
		},
		{
			name: 'Chainlink',
			symbol: 'LINK',
			address: '0x514910771af9ca656af840dff83e8264ecf986ca',
			chain: 'eth',
			emoji: '🔗',
			category: 'defi'
		},
		{
			name: 'Aave',
			symbol: 'AAVE',
			address: '0x7fc66500c84a76ad7e9c93437bfc5ac33e2ddae9',
			chain: 'eth',
			emoji: '👻',
			category: 'defi'
		}
	]
};
