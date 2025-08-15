import { getFarcasterClient } from '@/integrations/farcaster/client';
import type { FarcasterUser } from '@/integrations/farcaster/types';

export interface FIDAuthResult {
  success: boolean;
  user?: FarcasterUser;
  error?: string;
}

export interface FIDAuthOptions {
  validateWallet?: boolean;
  walletAddress?: string;
}

export const authenticateByFID = async (
  fid: number,
  options: FIDAuthOptions = {}
): Promise<FIDAuthResult> => {
  try {
    const farcasterClient = getFarcasterClient();
    const user = await farcasterClient.getUserByFid(fid);
    
    if (!user) {
      return {
        success: false,
        error: `User with FID ${fid} not found`,
      };
    }

    // Optional wallet validation
    if (options.validateWallet && options.walletAddress) {
      const verifiedAddresses = user.verifications.map(addr => addr.toLowerCase());
      const walletLower = options.walletAddress.toLowerCase();
      
      if (!verifiedAddresses.includes(walletLower)) {
        return {
          success: false,
          error: `Wallet ${options.walletAddress} is not verified for FID ${fid}`,
        };
      }
    }

    return {
      success: true,
      user,
    };
  } catch (error) {
    console.error('FID authentication failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Authentication failed',
    };
  }
};

export const extractFIDFromURL = (): number | null => {
  if (typeof window === 'undefined') return null;
  
  const urlParams = new URLSearchParams(window.location.search);
  const fidParam = urlParams.get('fid');
  
  if (fidParam) {
    const fid = parseInt(fidParam, 10);
    return isNaN(fid) ? null : fid;
  }
  
  return null;
};

export const getFIDFromReferrer = (): number | null => {
  if (typeof window === 'undefined') return null;
  
  const referrer = document.referrer;
  const fidMatch = referrer.match(/fid[=/](\d+)/i);
  
  return fidMatch ? parseInt(fidMatch[1], 10) : null;
};

export const autoAuthenticateFID = async (): Promise<FIDAuthResult> => {
  // Try to get FID from URL params first
  let fid = extractFIDFromURL();
  
  // Fallback to referrer
  if (!fid) {
    fid = getFIDFromReferrer();
  }
  
  if (!fid) {
    return {
      success: false,
      error: 'No FID found in URL or referrer',
    };
  }
  
  return authenticateByFID(fid);
};