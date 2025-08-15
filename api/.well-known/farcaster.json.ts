import { VercelRequest, VercelResponse } from '@vercel/node';

export default function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow GET requests
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Get the app URL from environment variable
  const appUrl = process.env.NEXT_PUBLIC_URL || 'https://thereef-goldenbayco.vercel.app';

  // Account association data provided by user
  const accountAssociation = {
    header: 'eyJmaWQiOjg2OTk5OSwidHlwZSI6ImN1c3RvZHkiLCJrZXkiOiIweDc2ZDUwQjBFMTQ3OWE5QmEyYkQ5MzVGMUU5YTI3QzBjNjQ5QzhDMTIifQ',
    payload: 'eyJkb21haW4iOiJ0aGVyZWYtZ29sZGVuYmF5Y28udmVyY2VsLmFwcCJ9',
    signature: 'MHg1YzljNWU1OTVmYWJhMWZmNGI1MmExOTA3MDIwYWIzZDBmOTk5MzFkNTBlYzZiYTI1YjUyOGNlNTFlYWYyZWZjNjAxYjQ4NWVmOGFhOWIwOTllMzgyNmQwODljYjE2M2NjODZjNjY1ODFlYzNlNzdkMDg5OTY0YzA3Mzg3MzYxZTFi'
  };

  // Frame configuration with required and optional fields
  const frame = {
    // Required fields
    version: '1',
    name: 'SoundProof',
    iconUrl: `${appUrl}/icon.png`,
    homeUrl: appUrl,
    imageUrl: `${appUrl}/og.png`,
    buttonTitle: 'Open',
    webhookUrl: `${appUrl}/api/webhook`,
    
    // Optional fields with defaults
    splashImageUrl: `${appUrl}/splash.png`,
    splashBackgroundColor: '#555555',
    primaryCategory: 'music' as const,
    tags: ['music', 'discovery', 'web3', 'creator', 'playlist']
  };

  // Return both accountAssociation and frame
  const response = {
    accountAssociation,
    frame
  };

  // Set appropriate headers
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'public, max-age=3600'); // Cache for 1 hour

  return res.status(200).json(response);
}