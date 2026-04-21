import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const DisclaimerBanner: React.FC = () => {
  return (
    <>
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          pointerEvents: 'none',
          zIndex: 2147483646,
          backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 300'><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='24' font-weight='bold' fill='rgba(0,0,0,0.06)' transform='rotate(-30 300 150)'>PERSONAL PORTFOLIO - NOT AFFILIATED</text></svg>")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '600px 300px'
        }}
      />
      <div 
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          width: '100%',
          backgroundColor: '#eab308',
          color: 'black',
          padding: '0.5rem 1rem',
          textAlign: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.5rem',
          zIndex: 2147483647,
          boxShadow: '0 -4px 6px -1px rgba(0,0,0,0.1)'
        }}
      >
        <AlertTriangle style={{ width: '1.25rem', height: '1.25rem', flexShrink: 0 }} />
        <p style={{ fontSize: '0.875rem', fontWeight: 600, margin: 0 }}>
          Disclaimer: This is a personal portfolio project. It is NOT affiliated with, endorsed by, or associated with Tata Group or Tata Capital in any way. All names, logos, and trademarks belong to their respective owners.
        </p>
      </div>
    </>
  );
};
