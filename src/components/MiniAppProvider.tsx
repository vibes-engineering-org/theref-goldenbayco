import React, { createContext, useContext, useEffect, useState } from 'react';
import { getMiniAppConfig, isMiniAppContext, MiniAppConfig } from '@/utils/miniAppConfig';
import { autoAuthenticateFID } from '@/utils/fidAuth';
import { useFarcasterAuth } from '@/hooks/useFarcasterAuth';
import { useBaseNetwork } from '@/hooks/useBaseNetwork';
import type { FarcasterUser } from '@/integrations/farcaster/types';

interface MiniAppContextType {
  config: MiniAppConfig;
  isMiniApp: boolean;
  platform: 'farcaster' | 'base' | 'universal';
  user: FarcasterUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  connectWallet: () => Promise<void>;
  disconnect: () => void;
}

const MiniAppContext = createContext<MiniAppContextType | null>(null);

export const useMiniApp = () => {
  const context = useContext(MiniAppContext);
  if (!context) {
    throw new Error('useMiniApp must be used within MiniAppProvider');
  }
  return context;
};

interface MiniAppProviderProps {
  children: React.ReactNode;
}

export const MiniAppProvider: React.FC<MiniAppProviderProps> = ({ children }) => {
  const [config] = useState(getMiniAppConfig());
  const [isLoading, setIsLoading] = useState(false);
  const isMiniApp = isMiniAppContext();
  
  const farcasterAuth = useFarcasterAuth();
  const baseNetwork = useBaseNetwork();

  // Auto-authenticate when in mini-app context
  useEffect(() => {
    const attemptAutoAuth = async () => {
      if (!isMiniApp) return;
      
      setIsLoading(true);
      try {
        // Try FID-based auth first (for Farcaster context)
        if (config.platform === 'farcaster') {
          const result = await autoAuthenticateFID();
          if (result.success && result.user) {
            console.log('Auto-authenticated via FID:', result.user);
            // Update auth state with FID user
          }
        }
      } catch (error) {
        console.log('Auto-auth failed, user will need to connect manually:', error);
      } finally {
        setIsLoading(false);
      }
    };

    attemptAutoAuth();
  }, [isMiniApp, config.platform]);

  const connectWallet = async () => {
    setIsLoading(true);
    try {
      if (config.platform === 'farcaster') {
        await farcasterAuth.signInWithFarcaster();
      } else if (config.platform === 'base') {
        await baseNetwork.connectToBase();
      }
    } catch (error) {
      console.error('Connection failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const disconnect = () => {
    if (config.platform === 'farcaster') {
      farcasterAuth.signOut();
    } else if (config.platform === 'base') {
      baseNetwork.disconnect();
    }
  };

  const value: MiniAppContextType = {
    config,
    isMiniApp,
    platform: config.platform,
    user: farcasterAuth.user,
    isAuthenticated: farcasterAuth.isConnected || baseNetwork.isConnected,
    isLoading: isLoading || farcasterAuth.isLoading || baseNetwork.isLoading,
    connectWallet,
    disconnect,
  };

  return (
    <MiniAppContext.Provider value={value}>
      {children}
    </MiniAppContext.Provider>
  );
};