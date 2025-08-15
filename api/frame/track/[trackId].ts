import type { VercelRequest, VercelResponse } from '@vercel/node';
import { supabase } from '../../../src/integrations/supabase/client';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { trackId } = req.query;
    const { untrustedData } = req.body;

    if (!trackId || typeof trackId !== 'string') {
      return res.status(400).json({ error: 'Track ID required' });
    }

    // Get track information from database
    const { data: track, error: trackError } = await supabase
      .from('tracks')
      .select('*')
      .eq('id', trackId)
      .single();

    if (trackError || !track) {
      return res.status(404).json({ error: 'Track not found' });
    }

    const buttonIndex = untrustedData?.buttonIndex;
    const baseUrl = process.env.VERCEL_URL 
      ? `https://${process.env.VERCEL_URL}` 
      : 'http://localhost:8080';

    // Handle different button actions
    switch (buttonIndex) {
      case 1: // Play button
        return res.status(200).send(`
          <!DOCTYPE html>
          <html>
            <head>
              <meta property="fc:frame" content="vNext" />
              <meta property="fc:frame:image" content="${baseUrl}/api/frame/track/${trackId}/playing" />
              <meta property="fc:frame:image:aspect_ratio" content="1:1" />
              <meta property="fc:frame:button:1" content="⏸️ Pause" />
              <meta property="fc:frame:button:2" content="💳 Own (3¢)" />
              <meta property="fc:frame:button:3" content="🔗 Open App" />
              <meta property="fc:frame:button:1:action" content="post" />
              <meta property="fc:frame:button:2:action" content="post" />
              <meta property="fc:frame:button:3:action" content="link" />
              <meta property="fc:frame:button:3:target" content="${baseUrl}/song/${trackId}" />
              <meta property="fc:frame:post_url" content="${baseUrl}/api/frame/track/${trackId}" />
              <meta property="og:title" content="${track.title} - Now Playing" />
              <meta property="og:description" content="Playing on SoundProof" />
            </head>
            <body>
              <h1>Now Playing: ${track.title}</h1>
            </body>
          </html>
        `);

      case 2: // Buy button
        return res.status(200).send(`
          <!DOCTYPE html>
          <html>
            <head>
              <meta property="fc:frame" content="vNext" />
              <meta property="fc:frame:image" content="${baseUrl}/api/frame/track/${trackId}/purchase-success" />
              <meta property="fc:frame:image:aspect_ratio" content="1:1" />
              <meta property="fc:frame:button:1" content="🎵 Play Owned Track" />
              <meta property="fc:frame:button:2" content="🔗 View in App" />
              <meta property="fc:frame:button:1:action" content="post" />
              <meta property="fc:frame:button:2:action" content="link" />
              <meta property="fc:frame:button:2:target" content="${baseUrl}/song/${trackId}" />
              <meta property="fc:frame:post_url" content="${baseUrl}/api/frame/track/${trackId}" />
              <meta property="og:title" content="Track Purchased!" />
              <meta property="og:description" content="You now own ${track.title} forever" />
            </head>
            <body>
              <h1>Successfully purchased: ${track.title}</h1>
              <p>You now own this track forever!</p>
            </body>
          </html>
        `);

      default:
        // Return to initial frame state
        return res.status(200).send(`
          <!DOCTYPE html>
          <html>
            <head>
              <meta property="fc:frame" content="vNext" />
              <meta property="fc:frame:image" content="${baseUrl}/api/frame/track/${trackId}/image" />
              <meta property="fc:frame:image:aspect_ratio" content="1:1" />
              <meta property="fc:frame:button:1" content="🎵 Play" />
              <meta property="fc:frame:button:2" content="💳 Own (3¢)" />
              <meta property="fc:frame:button:3" content="🔗 Open App" />
              <meta property="fc:frame:button:1:action" content="post" />
              <meta property="fc:frame:button:2:action" content="post" />
              <meta property="fc:frame:button:3:action" content="link" />
              <meta property="fc:frame:button:3:target" content="${baseUrl}/song/${trackId}" />
              <meta property="fc:frame:post_url" content="${baseUrl}/api/frame/track/${trackId}" />
              <meta property="og:title" content="${track.title}" />
              <meta property="og:description" content="Listen and own on SoundProof" />
            </head>
            <body>
              <h1>${track.title}</h1>
              <p>Discover music on SoundProof</p>
            </body>
          </html>
        `);
    }
  } catch (error) {
    console.error('Frame API error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}