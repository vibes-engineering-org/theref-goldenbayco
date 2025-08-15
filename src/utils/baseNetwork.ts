import { ethers } from 'ethers';

export const BASE_MAINNET_CONFIG = {
  chainId: '0x2105', // 8453 in hex
  chainName: 'Base',
  nativeCurrency: {
    name: 'Ethereum',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: ['https://mainnet.base.org'],
  blockExplorerUrls: ['https://basescan.org'],
};

export const BASE_SEPOLIA_CONFIG = {
  chainId: '0x14A34', // 84532 in hex
  chainName: 'Base Sepolia',
  nativeCurrency: {
    name: 'Ethereum',
    symbol: 'ETH',
    decimals: 18,
  },
  rpcUrls: ['https://sepolia.base.org'],
  blockExplorerUrls: ['https://sepolia.basescan.org'],
};

export const addBaseNetwork = async (isTestnet: boolean = false): Promise<void> => {
  if (!window.ethereum) {
    throw new Error('MetaMask is not installed');
  }

  const config = isTestnet ? BASE_SEPOLIA_CONFIG : BASE_MAINNET_CONFIG;

  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: config.chainId }],
    });
  } catch (switchError: any) {
    if (switchError.code === 4902) {
      try {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [config],
        });
      } catch (addError) {
        throw new Error('Failed to add Base network to wallet');
      }
    } else {
      throw new Error('Failed to switch to Base network');
    }
  }
};

export const getBaseProvider = (isTestnet: boolean = false): ethers.providers.JsonRpcProvider => {
  const rpcUrl = isTestnet 
    ? BASE_SEPOLIA_CONFIG.rpcUrls[0] 
    : BASE_MAINNET_CONFIG.rpcUrls[0];
  
  return new ethers.providers.JsonRpcProvider(rpcUrl);
};

export const isBaseNetwork = (chainId: number): boolean => {
  return chainId === 8453 || chainId === 84532; // Base mainnet or Base Sepolia
};

export const getBaseChainId = (isTestnet: boolean = false): number => {
  return isTestnet ? 84532 : 8453;
};