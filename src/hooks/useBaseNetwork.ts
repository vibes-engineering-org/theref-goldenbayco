import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { addBaseNetwork, getBaseProvider, isBaseNetwork, getBaseChainId } from '@/utils/baseNetwork';
import { useToast } from '@/hooks/use-toast';

interface BaseNetworkState {
  isConnected: boolean;
  isCorrectNetwork: boolean;
  chainId: number | null;
  provider: ethers.providers.JsonRpcProvider | null;
  signer: ethers.providers.JsonRpcSigner | null;
  isLoading: boolean;
}

export const useBaseNetwork = (isTestnet: boolean = false) => {
  const [state, setState] = useState<BaseNetworkState>({
    isConnected: false,
    isCorrectNetwork: false,
    chainId: null,
    provider: null,
    signer: null,
    isLoading: false,
  });
  
  const { toast } = useToast();
  const targetChainId = getBaseChainId(isTestnet);

  const connectToBase = async () => {
    if (!window.ethereum) {
      toast({
        title: "Wallet Required",
        description: "Please install MetaMask or another Web3 wallet to continue.",
        variant: "destructive",
      });
      return;
    }

    setState(prev => ({ ...prev, isLoading: true }));

    try {
      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      // Add/switch to Base network
      await addBaseNetwork(isTestnet);
      
      // Create provider and signer
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const network = await provider.getNetwork();
      
      const isCorrectNetwork = isBaseNetwork(network.chainId);
      
      setState({
        isConnected: true,
        isCorrectNetwork,
        chainId: network.chainId,
        provider,
        signer,
        isLoading: false,
      });

      if (isCorrectNetwork) {
        toast({
          title: "Connected to Base",
          description: `Successfully connected to Base ${isTestnet ? 'Sepolia' : 'Mainnet'}`,
        });
      }
      
    } catch (error) {
      console.error('Failed to connect to Base:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      toast({
        title: "Connection Failed",
        description: error instanceof Error ? error.message : "Failed to connect to Base network",
        variant: "destructive",
      });
    }
  };

  const switchToBase = async () => {
    if (!window.ethereum) return;
    
    setState(prev => ({ ...prev, isLoading: true }));
    
    try {
      await addBaseNetwork(isTestnet);
      
      // Refresh connection state
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const network = await provider.getNetwork();
      const signer = provider.getSigner();
      
      setState(prev => ({
        ...prev,
        isCorrectNetwork: isBaseNetwork(network.chainId),
        chainId: network.chainId,
        provider,
        signer,
        isLoading: false,
      }));
      
    } catch (error) {
      console.error('Failed to switch to Base:', error);
      setState(prev => ({ ...prev, isLoading: false }));
      toast({
        title: "Network Switch Failed",
        description: "Failed to switch to Base network",
        variant: "destructive",
      });
    }
  };

  const disconnect = () => {
    setState({
      isConnected: false,
      isCorrectNetwork: false,
      chainId: null,
      provider: null,
      signer: null,
      isLoading: false,
    });
  };

  // Listen for account and network changes
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect();
      }
    };

    const handleChainChanged = (chainId: string) => {
      const numericChainId = parseInt(chainId, 16);
      const isCorrect = isBaseNetwork(numericChainId);
      
      setState(prev => ({
        ...prev,
        chainId: numericChainId,
        isCorrectNetwork: isCorrect,
      }));
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    window.ethereum.on('chainChanged', handleChainChanged);

    return () => {
      if (window.ethereum.removeListener) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, []);

  // Check initial connection state
  useEffect(() => {
    const checkConnection = async () => {
      if (!window.ethereum) return;

      try {
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        const accounts = await provider.listAccounts();
        
        if (accounts.length > 0) {
          const network = await provider.getNetwork();
          const signer = provider.getSigner();
          const isCorrect = isBaseNetwork(network.chainId);
          
          setState({
            isConnected: true,
            isCorrectNetwork: isCorrect,
            chainId: network.chainId,
            provider,
            signer,
            isLoading: false,
          });
        }
      } catch (error) {
        console.error('Failed to check connection:', error);
      }
    };

    checkConnection();
  }, []);

  return {
    ...state,
    connectToBase,
    switchToBase,
    disconnect,
    targetChainId,
    networkName: isTestnet ? 'Base Sepolia' : 'Base Mainnet',
  };
};