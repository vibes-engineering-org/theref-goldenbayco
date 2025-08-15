import React from 'react';
import { PROJECT_TITLE, PROJECT_DESCRIPTION } from '@/constants';

interface OpenGraphImageProps {
  title?: string;
  description?: string;
  width?: number;
  height?: number;
}

export const OpenGraphImage: React.FC<OpenGraphImageProps> = ({
  title = PROJECT_TITLE,
  description = PROJECT_DESCRIPTION,
  width = 1200,
  height = 630,
}) => {
  return (
    <div
      style={{
        width: `${width}px`,
        height: `${height}px`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #92400e 100%)',
        color: '#ffffff',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        position: 'relative',
        padding: '80px',
        boxSizing: 'border-box',
      }}
    >
      {/* Background Pattern */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.1,
          background: `
            radial-gradient(circle at 25% 25%, #ffffff 2px, transparent 2px),
            radial-gradient(circle at 75% 75%, #ffffff 2px, transparent 2px)
          `,
          backgroundSize: '100px 100px',
        }}
      />
      
      {/* Content Container */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          maxWidth: '1000px',
          zIndex: 1,
        }}
      >
        {/* Main Title */}
        <h1
          style={{
            fontSize: '72px',
            fontWeight: '800',
            margin: '0 0 32px 0',
            lineHeight: '1.1',
            letterSpacing: '-0.02em',
            textShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
          }}
        >
          {title}
        </h1>
        
        {/* Description */}
        <p
          style={{
            fontSize: '32px',
            fontWeight: '400',
            margin: '0',
            lineHeight: '1.4',
            maxWidth: '900px',
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
            opacity: 0.95,
          }}
        >
          {description}
        </p>
        
        {/* Bottom Badge */}
        <div
          style={{
            position: 'absolute',
            bottom: '40px',
            right: '40px',
            padding: '16px 24px',
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '12px',
            fontSize: '18px',
            fontWeight: '600',
            backdropFilter: 'blur(10px)',
          }}
        >
          Music Discovery Platform
        </div>
      </div>
    </div>
  );
};

export default OpenGraphImage;