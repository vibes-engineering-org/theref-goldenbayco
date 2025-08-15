import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Share2, Music, Clock, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useFarcasterAuth } from '@/hooks/useFarcasterAuth';

interface Track {
  id: string;
  title: string;
  artist: string;
  duration: number;
}

interface PlaylistCasterProps {
  tracks: Track[];
  onCast?: (playlistData: PlaylistCastData) => Promise<void>;
}

interface PlaylistCastData {
  title: string;
  description: string;
  tracks: Track[];
  coverImageUrl?: string;
}

export const PlaylistCaster: React.FC<PlaylistCasterProps> = ({
  tracks,
  onCast,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { user, isConnected } = useFarcasterAuth();

  const totalDuration = tracks.reduce((sum, track) => sum + track.duration, 0);
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatTotalDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  const handleCast = async () => {
    if (!isConnected || !user) {
      toast({
        title: "Authentication Required",
        description: "Please connect your Farcaster account to cast playlists.",
        variant: "destructive",
      });
      return;
    }

    if (!title.trim()) {
      toast({
        title: "Title Required",
        description: "Please enter a title for your playlist.",
        variant: "destructive",
      });
      return;
    }

    if (tracks.length === 0) {
      toast({
        title: "No Tracks",
        description: "Add some tracks to your playlist before casting.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const playlistData: PlaylistCastData = {
        title: title.trim(),
        description: description.trim(),
        tracks,
      };

      if (onCast) {
        await onCast(playlistData);
      } else {
        // Default casting implementation
        await castPlaylistToFarcaster(playlistData, user.fid);
      }

      toast({
        title: "Playlist Casted!",
        description: `"${title}" has been shared to Farcaster.`,
      });

      // Reset form
      setTitle('');
      setDescription('');
    } catch (error) {
      console.error('Failed to cast playlist:', error);
      toast({
        title: "Cast Failed",
        description: error instanceof Error ? error.message : "Failed to cast playlist.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const castPlaylistToFarcaster = async (playlistData: PlaylistCastData, fid: number) => {
    // This would integrate with Farcaster's casting API
    const castText = generateCastText(playlistData);
    
    // For now, we'll simulate the cast
    console.log('Casting to Farcaster:', { castText, fid, playlistData });
    
    // In a real implementation, this would call the Farcaster API:
    // await farcasterClient.publishCast({
    //   text: castText,
    //   embeds: [{ url: playlistUrl }]
    // });
  };

  const generateCastText = (playlistData: PlaylistCastData): string => {
    const trackList = playlistData.tracks
      .slice(0, 3)
      .map((track, index) => `${index + 1}. ${track.title} - ${track.artist}`)
      .join('\n');
    
    const moreTracksText = playlistData.tracks.length > 3 
      ? `\n+${playlistData.tracks.length - 3} more tracks`
      : '';

    return `🎵 ${playlistData.title}

${playlistData.description ? playlistData.description + '\n\n' : ''}${trackList}${moreTracksText}

${playlistData.tracks.length} tracks • ${formatTotalDuration(totalDuration)}

Listen on SoundProof 🎧`;
  };

  if (!isConnected) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <Share2 className="w-12 h-12 mx-auto text-gray-400" />
            <div>
              <h3 className="font-semibold text-lg mb-2">Share Your Playlist</h3>
              <p className="text-gray-600">
                Connect your Farcaster account to cast playlists to your followers.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Share2 className="w-5 h-5" />
          Cast Playlist to Farcaster
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Playlist Title</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="My Awesome Playlist"
            maxLength={100}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description (Optional)</label>
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Tell your followers about this playlist..."
            maxLength={200}
            rows={3}
          />
        </div>

        <div className="bg-gray-50 rounded-lg p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Music className="w-4 h-4 text-gray-600" />
              <span className="font-medium">{tracks.length} tracks</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-600">
                {formatTotalDuration(totalDuration)}
              </span>
            </div>
          </div>
          
          <div className="space-y-2">
            {tracks.slice(0, 3).map((track, index) => (
              <div key={track.id} className="flex items-center justify-between text-sm">
                <span className="font-medium">
                  {index + 1}. {track.title}
                </span>
                <span className="text-gray-500">{track.artist}</span>
              </div>
            ))}
            {tracks.length > 3 && (
              <div className="text-sm text-gray-500 italic">
                +{tracks.length - 3} more tracks
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <User className="w-4 h-4" />
          <span className="text-sm">
            Casting as <Badge variant="secondary">@{user?.username}</Badge>
          </span>
        </div>

        <Button 
          onClick={handleCast}
          disabled={isLoading || !title.trim() || tracks.length === 0}
          className="w-full"
        >
          {isLoading ? 'Casting...' : 'Cast Playlist'}
        </Button>
      </CardContent>
    </Card>
  );
};