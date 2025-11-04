export interface CryptoAsset {
  id: string;
  name: string;
  symbol: string;
  chain: string;
  balance: number;
  value: number;
  change24h: number;
  status: 'active' | 'inactive' | 'staking';
  icon: string;
}

export interface FilterState {
  searchQuery: string;
  statusFilter: string;
  selectedChain: string;
}