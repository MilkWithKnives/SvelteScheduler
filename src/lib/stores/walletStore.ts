import { writable } from 'svelte/store';
import { createPublicClient, createWalletClient, custom, http, type Address } from 'viem';
import { mainnet } from 'viem/chains';

export interface WalletState {
	address: Address | null;
	chainId: number | null;
	isConnected: boolean;
	balance: string | null;
}

export const walletState = writable<WalletState>({
	address: null,
	chainId: null,
	isConnected: false,
	balance: null
});

let publicClient: ReturnType<typeof createPublicClient> | null = null;
let walletClient: ReturnType<typeof createWalletClient> | null = null;

export const walletService = {
	async connect() {
		if (typeof window === 'undefined' || !window.ethereum) {
			throw new Error('MetaMask not installed');
		}

		try {
			// Request account access
			const accounts = await window.ethereum.request({
				method: 'eth_requestAccounts'
			});

			const address = accounts[0] as Address;

			// Create clients
			publicClient = createPublicClient({
				chain: mainnet,
				transport: custom(window.ethereum)
			});

			walletClient = createWalletClient({
				chain: mainnet,
				transport: custom(window.ethereum)
			});

			// Get chain ID
			const chainId = await publicClient.getChainId();

			// Get balance
			const balance = await publicClient.getBalance({ address });

			walletState.set({
				address,
				chainId,
				isConnected: true,
				balance: (Number(balance) / 1e18).toFixed(4)
			});

			// Listen for account changes
			window.ethereum.on('accountsChanged', (accounts: string[]) => {
				if (accounts.length === 0) {
					this.disconnect();
				} else {
					walletState.update((state) => ({
						...state,
						address: accounts[0] as Address
					}));
				}
			});

			// Listen for chain changes
			window.ethereum.on('chainChanged', () => {
				window.location.reload();
			});

			return address;
		} catch (error) {
			console.error('Failed to connect wallet:', error);
			throw error;
		}
	},

	disconnect() {
		walletState.set({
			address: null,
			chainId: null,
			isConnected: false,
			balance: null
		});
		publicClient = null;
		walletClient = null;
	},

	getPublicClient() {
		return publicClient;
	},

	getWalletClient() {
		return walletClient;
	}
};

// Extend Window interface
declare global {
	interface Window {
		ethereum?: any;
	}
}
