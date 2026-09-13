import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Set Share — Peer-to-Peer Travel & Space Sharing',
    short_name: 'SetShare',
    description:
      'Smart ride & space sharing platform connecting verified drivers and travelers with real-time GPS telemetry and instant UPI escrow.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0E1A',
    theme_color: '#0A0E1A',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
