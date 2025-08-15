import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Play, Share2, Heart } from 'lucide-react';

interface FarcasterFrameProps {
  trackId: string;
  title: string;
  artist: string;
  coverImageUrl?: string;
  duration?: number;
  price?: number;
  isOwned?: boolean;
  onPlay?: () => void;
  onBuy?: () => void;
  onShare?: () => void;
  onLike?: () => void;
}

export const FarcasterFrame: React.FC<FarcasterFrameProps> = ({
  trackId,
  title,
  artist,
  coverImageUrl,
  duration,
  price = 0.03,
  isOwned = false,
  onPlay,
  onBuy,
  onShare,
  onLike,
}) => {
  const formatDuration = (seconds: number = 0) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatPrice = (priceInEth: number) => {
    if (priceInEth >= 0.01) return `$${(priceInEth * 100).toFixed(0)}¢`;
    return `$${(priceInEth * 100).toFixed(1)}¢`;
  };

  return (
    <Card className="w-full max-w-sm mx-auto bg-gradient-to-br from-purple-900 to-blue-900 border-purple-500/20 text-white">
      <div className="p-4 space-y-4">
        <div className="aspect-square relative overflow-hidden rounded-lg">
          {coverImageUrl ? (
            <img 
              src={coverImageUrl} 
              alt={`${title} by ${artist}`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <div className="text-6xl opacity-50">♪</div>
            </div>
          )}
        </div>
        
        <div className="space-y-2">
          <h3 className="font-bold text-lg leading-tight line-clamp-2">{title}</h3>
          <p className="text-gray-300 text-sm">{artist}</p>
          {duration && (
            <p className="text-gray-400 text-xs">{formatDuration(duration)}</p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <Button
            onClick={onPlay}
            variant="secondary"
            size="sm"
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white border-none"
          >
            <Play className="w-4 h-4" />
            Play
          </Button>
          
          {!isOwned ? (
            <Button
              onClick={onBuy}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              size="sm"
            >
              Own for {formatPrice(price)}
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                onClick={onLike}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <Heart className="w-4 h-4" />
              </Button>
              <Button
                onClick={onShare}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
        
        <div className="text-center">
          <p className="text-xs text-gray-400">
            Discover on SoundProof
          </p>
        </div>
      </div>
    </Card>
  );
};