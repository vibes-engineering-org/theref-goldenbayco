export interface FrameMetadata {
  'fc:frame': string;
  'fc:frame:image': string;
  'fc:frame:image:aspect_ratio'?: '1.91:1' | '1:1';
  'fc:frame:button:1'?: string;
  'fc:frame:button:2'?: string;
  'fc:frame:button:3'?: string;
  'fc:frame:button:4'?: string;
  'fc:frame:button:1:action'?: 'post' | 'post_redirect' | 'mint' | 'link';
  'fc:frame:button:2:action'?: 'post' | 'post_redirect' | 'mint' | 'link';
  'fc:frame:button:3:action'?: 'post' | 'post_redirect' | 'mint' | 'link';
  'fc:frame:button:4:action'?: 'post' | 'post_redirect' | 'mint' | 'link';
  'fc:frame:button:1:target'?: string;
  'fc:frame:button:2:target'?: string;
  'fc:frame:button:3:target'?: string;
  'fc:frame:button:4:target'?: string;
  'fc:frame:post_url'?: string;
  'fc:frame:input:text'?: string;
  'og:title': string;
  'og:description': string;
  'og:image': string;
  'og:url': string;
}

export const generateTrackFrameMetadata = (
  trackId: string,
  title: string,
  artist: string,
  imageUrl: string,
  baseUrl: string
): FrameMetadata => {
  return {
    'fc:frame': 'vNext',
    'fc:frame:image': imageUrl,
    'fc:frame:image:aspect_ratio': '1:1',
    'fc:frame:button:1': '🎵 Play',
    'fc:frame:button:2': '💳 Own (3¢)',
    'fc:frame:button:3': '🔗 Open App',
    'fc:frame:button:1:action': 'post',
    'fc:frame:button:2:action': 'post',
    'fc:frame:button:3:action': 'link',
    'fc:frame:button:3:target': `${baseUrl}/song/${trackId}`,
    'fc:frame:post_url': `${baseUrl}/api/frame/track/${trackId}`,
    'og:title': `${title} by ${artist}`,
    'og:description': `Listen and own this track on SoundProof - Pay once, own forever`,
    'og:image': imageUrl,
    'og:url': `${baseUrl}/song/${trackId}`,
  };
};

export const generatePlaylistFrameMetadata = (
  playlistId: string,
  title: string,
  curator: string,
  imageUrl: string,
  trackCount: number,
  baseUrl: string
): FrameMetadata => {
  return {
    'fc:frame': 'vNext',
    'fc:frame:image': imageUrl,
    'fc:frame:image:aspect_ratio': '1.91:1',
    'fc:frame:button:1': '▶️ Play All',
    'fc:frame:button:2': '💎 View Tracks',
    'fc:frame:button:3': '🔗 Open App',
    'fc:frame:button:1:action': 'post',
    'fc:frame:button:2:action': 'post',
    'fc:frame:button:3:action': 'link',
    'fc:frame:button:3:target': `${baseUrl}/playlist/${playlistId}`,
    'fc:frame:post_url': `${baseUrl}/api/frame/playlist/${playlistId}`,
    'og:title': `${title} by @${curator}`,
    'og:description': `${trackCount} tracks curated on SoundProof`,
    'og:image': imageUrl,
    'og:url': `${baseUrl}/playlist/${playlistId}`,
  };
};

export const injectFrameMetadata = (metadata: FrameMetadata): void => {
  Object.entries(metadata).forEach(([property, content]) => {
    let metaTag = document.querySelector(`meta[property="${property}"]`);
    
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.setAttribute('property', property);
      document.head.appendChild(metaTag);
    }
    
    metaTag.setAttribute('content', content);
  });
};