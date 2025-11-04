import type { CryptoAsset } from '../types';

export const mockCryptoData: CryptoAsset[] = [
  {
    id: '1',
    name: 'Ethereum',
    symbol: 'ETH',
    chain: 'Ethereum',
    balance: 2.5,
    value: 4500,
    change24h: 2.5,
    status: 'active',
    icon: 'https://cryptologos.cc/logos/ethereum-eth-logo.png'
  },
  {
    id: '2',
    name: 'Bitcoin',
    symbol: 'BTC',
    chain: 'Bitcoin',
    balance: 0.1,
    value: 3500,
    change24h: -1.2,
    status: 'active',
    icon: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png'
  },
  {
    id: '3',
    name: 'Polygon',
    symbol: 'MATIC',
    chain: 'Polygon',
    balance: 500,
    value: 280,
    change24h: 5.8,
    status: 'staking',
    icon: 'https://cryptologos.cc/logos/polygon-matic-logo.png'
  },
  {
    id: '4',
    name: 'Avalanche',
    symbol: 'AVAX',
    chain: 'Avalanche',
    balance: 25,
    value: 600,
    change24h: 3.2,
    status: 'active',
    icon: 'https://cryptologos.cc/logos/avalanche-avax-logo.png'
  },
  {
    id: '5',
    name: 'Chainlink',
    symbol: 'LINK',
    chain: 'Ethereum',
    balance: 50,
    value: 400,
    change24h: -0.5,
    status: 'inactive',
    icon: 'https://cryptologos.cc/logos/chainlink-link-logo.png'
  },
  {
    id: '6',
    name: 'Uniswap',
    symbol: 'UNI',
    chain: 'Ethereum',
    balance: 30,
    value: 180,
    change24h: 1.8,
    status: 'active',
    icon: 'https://cryptologos.cc/logos/uniswap-uni-logo.png'
  },
  {
    id: '7',
    name: 'Solana',
    symbol: 'SOL',
    chain: 'Solana',
    balance: 8,
    value: 320,
    change24h: 8.5,
    status: 'staking',
    icon: 'https://cryptologos.cc/logos/solana-sol-logo.png'
  },
  {
    id: '8',
    name: 'Cardano',
    symbol: 'ADA',
    chain: 'Cardano',
    balance: 1000,
    value: 350,
    change24h: -2.1,
    status: 'active',
    icon: 'https://cryptologos.cc/logos/cardano-ada-logo.png'
  }
];
