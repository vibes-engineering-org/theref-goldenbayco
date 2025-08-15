export interface MiniAppConfig {
  name: string;
  version: string;
  platform: 'farcaster' | 'base' | 'universal';
  features: {
    frames: boolean;
    casting: boolean;
    payments: boolean;
    social: boolean;
  };
  constraints: {
    maxFrameSize: number;
    maxImageSize: number;
    maxAudioDuration: number;
  };
  endpoints: {
    frame: string;
    api: string;
    assets: string;
  };
}

export const FARCASTER_MINIAPP_CONFIG: MiniAppConfig = {
  name: 'SoundProof',
  version: '1.0.0',
  platform: 'farcaster',
  features: {
    frames: true,
    casting: true,
    payments: true,
    social: true,
  },
  constraints: {
    maxFrameSize: 1024 * 1024, // 1MB frame image limit
    maxImageSize: 10 * 1024 * 1024, // 10MB image limit
    maxAudioDuration: 300, // 5 minutes max preview
  },
  endpoints: {
    frame: '/api/frame',
    api: '/api',
    assets: '/assets',
  },
};

export const BASE_MINIAPP_CONFIG: MiniAppConfig = {
  name: 'SoundProof',
  version: '1.0.0',
  platform: 'base',
  features: {
    frames: false,
    casting: false,
    payments: true,
    social: false,
  },
  constraints: {
    maxFrameSize: 0,
    maxImageSize: 20 * 1024 * 1024, // 20MB image limit
    maxAudioDuration: 600, // 10 minutes max
  },
  endpoints: {
    frame: '',
    api: '/api',
    assets: '/assets',
  },
};

export const getMiniAppConfig = (): MiniAppConfig => {
  // Detect platform based on user agent or referrer
  const userAgent = typeof window !== 'undefined' ? window.navigator.userAgent : '';
  const referrer = typeof window !== 'undefined' ? document.referrer : '';
  
  if (userAgent.includes('Warpcast') || referrer.includes('warpcast.com')) {
    return FARCASTER_MINIAPP_CONFIG;
  }
  
  if (userAgent.includes('Base') || referrer.includes('base.org')) {
    return BASE_MINIAPP_CONFIG;
  }
  
  // Default to Farcaster config for universal compatibility
  return FARCASTER_MINIAPP_CONFIG;
};

export const isMiniAppContext = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const userAgent = window.navigator.userAgent;
  const referrer = document.referrer;
  
  return (
    userAgent.includes('Warpcast') ||
    referrer.includes('warpcast.com') ||
    userAgent.includes('Base') ||
    referrer.includes('base.org') ||
    window.location.search.includes('miniapp=true')
  );
};

export const optimizeForMiniApp = () => {
  if (!isMiniAppContext()) return;
  
  // Add mini-app specific CSS class
  document.body.classList.add('miniapp-context');
  
  // Disable right-click context menu in mini-app
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });
  
  // Optimize touch interactions
  document.addEventListener('touchstart', () => {}, { passive: true });
};