import type { PriceData } from '$lib/stores/priceStore';

export class PriceWebSocket {
	private connections: Map<string, WebSocket> = new Map();
	private callbacks: Set<(data: PriceData) => void> = new Set();

	subscribe(callback: (data: PriceData) => void) {
		this.callbacks.add(callback);
		return () => this.callbacks.delete(callback);
	}

	private emit(data: PriceData) {
		this.callbacks.forEach((cb) => cb(data));
	}

	// Connect to Binance WebSocket
	connectBinance(symbols: string[]) {
		const streams = symbols
			.map((symbol) => `${symbol.toLowerCase()}@ticker`)
			.join('/');

		const ws = new WebSocket(`wss://stream.binance.com:9443/stream?streams=${streams}`);

		ws.onmessage = (event) => {
			const data = JSON.parse(event.data);
			if (data.data) {
				const ticker = data.data;
				this.emit({
					exchange: 'binance',
					symbol: ticker.s,
					bid: parseFloat(ticker.b),
					ask: parseFloat(ticker.a),
					volume: parseFloat(ticker.v),
					timestamp: ticker.E
				});
			}
		};

		ws.onerror = (error) => {
			console.error('Binance WebSocket error:', error);
		};

		ws.onclose = () => {
			console.log('Binance WebSocket closed, reconnecting...');
			setTimeout(() => this.connectBinance(symbols), 5000);
		};

		this.connections.set('binance', ws);
	}

	// Connect to Coinbase WebSocket
	connectCoinbase(symbols: string[]) {
		const ws = new WebSocket('wss://ws-feed.exchange.coinbase.com');

		ws.onopen = () => {
			ws.send(
				JSON.stringify({
					type: 'subscribe',
					product_ids: symbols,
					channels: ['ticker']
				})
			);
		};

		ws.onmessage = (event) => {
			const data = JSON.parse(event.data);
			if (data.type === 'ticker') {
				this.emit({
					exchange: 'coinbase',
					symbol: data.product_id,
					bid: parseFloat(data.best_bid),
					ask: parseFloat(data.best_ask),
					volume: parseFloat(data.volume_24h),
					timestamp: new Date(data.time).getTime()
				});
			}
		};

		ws.onerror = (error) => {
			console.error('Coinbase WebSocket error:', error);
		};

		ws.onclose = () => {
			console.log('Coinbase WebSocket closed, reconnecting...');
			setTimeout(() => this.connectCoinbase(symbols), 5000);
		};

		this.connections.set('coinbase', ws);
	}

	// Connect to Kraken WebSocket
	connectKraken(symbols: string[]) {
		const ws = new WebSocket('wss://ws.kraken.com');

		ws.onopen = () => {
			ws.send(
				JSON.stringify({
					event: 'subscribe',
					pair: symbols,
					subscription: { name: 'ticker' }
				})
			);
		};

		ws.onmessage = (event) => {
			const data = JSON.parse(event.data);
			if (Array.isArray(data) && data[2] === 'ticker') {
				const ticker = data[1];
				this.emit({
					exchange: 'kraken',
					symbol: data[3],
					bid: parseFloat(ticker.b[0]),
					ask: parseFloat(ticker.a[0]),
					volume: parseFloat(ticker.v[1]),
					timestamp: Date.now()
				});
			}
		};

		ws.onerror = (error) => {
			console.error('Kraken WebSocket error:', error);
		};

		ws.onclose = () => {
			console.log('Kraken WebSocket closed, reconnecting...');
			setTimeout(() => this.connectKraken(symbols), 5000);
		};

		this.connections.set('kraken', ws);
	}

	// Simulate DEX prices (Uniswap, PancakeSwap) with polling
	// In production, replace with 1Inch API, The Graph, or direct contract calls
	connectDEX(symbols: string[]) {
		const updateDEXPrices = () => {
			symbols.forEach((symbol) => {
				// Fetch base price from existing CEX data or use default
				const basePrice =
					symbol === 'BTCUSDT'
						? 43000
						: symbol === 'ETHUSDT'
							? 2300
							: symbol === 'SOLUSDT'
								? 105
								: 38;

				// DEX prices typically have higher spreads and can vary more
				const variance = (Math.random() - 0.5) * 150; // More variance for DEX
				const spread = Math.random() * 80 + 20; // Wider spreads on DEX
				const bid = basePrice + variance - spread / 2;
				const ask = basePrice + variance + spread / 2;

				// Emit Uniswap price
				this.emit({
					exchange: 'uniswap',
					symbol: symbol,
					bid: Number(bid.toFixed(2)),
					ask: Number(ask.toFixed(2)),
					volume: Number((Math.random() * 50).toFixed(2)), // Lower volume on DEX
					timestamp: Date.now()
				});

				// Also emit PancakeSwap for BSC
				const bscVariance = (Math.random() - 0.5) * 120;
				const bscSpread = Math.random() * 70 + 15;
				this.emit({
					exchange: 'pancakeswap',
					symbol: symbol,
					bid: Number((basePrice + bscVariance - bscSpread / 2).toFixed(2)),
					ask: Number((basePrice + bscVariance + bscSpread / 2).toFixed(2)),
					volume: Number((Math.random() * 40).toFixed(2)),
					timestamp: Date.now()
				});
			});
		};

		// Update every 2 seconds (DEX data typically updates slower than CEX)
		updateDEXPrices(); // Initial update
		const interval = setInterval(updateDEXPrices, 2000);

		// Store interval for cleanup
		this.connections.set('dex-interval', interval as any);
	}

	// Fetch real DEX quote from 1Inch API
	async fetch1InchQuote(fromToken: string, toToken: string, amount: string, chainId = 1) {
		try {
			// 1Inch API v5 endpoint
			const url = `https://api.1inch.dev/swap/v5.2/${chainId}/quote?src=${fromToken}&dst=${toToken}&amount=${amount}`;

			const response = await fetch(url, {
				headers: {
					Authorization: 'Bearer YOUR_1INCH_API_KEY' // Replace with actual API key
				}
			});

			if (!response.ok) {
				console.error('1Inch API error:', response.statusText);
				return null;
			}

			const data = await response.json();
			return {
				toAmount: data.toAmount,
				estimatedGas: data.estimatedGas,
				protocols: data.protocols
			};
		} catch (error) {
			console.error('Failed to fetch 1Inch quote:', error);
			return null;
		}
	}

	disconnect(exchange?: string) {
		if (exchange) {
			const connection = this.connections.get(exchange);
			if (connection instanceof WebSocket) {
				connection.close();
			} else if (typeof connection === 'number') {
				clearInterval(connection);
			}
			this.connections.delete(exchange);
		} else {
			this.connections.forEach((connection) => {
				if (connection instanceof WebSocket) {
					connection.close();
				} else if (typeof connection === 'number') {
					clearInterval(connection);
				}
			});
			this.connections.clear();
		}
	}
}
