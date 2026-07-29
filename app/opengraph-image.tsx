import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Pranav Mehta — Full Stack & MERN Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#050505', // matches portfolio dark theme
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '100%',
            borderTop: '12px solid #22d3ee', // cyan-400 accent
            borderBottom: '12px solid #38bdf8', // sky-400 accent
            padding: '40px',
          }}
        >
          {/* Logo / Monogram placeholder */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              color: '#22d3ee',
              fontSize: '40px',
              fontWeight: 'bold',
              marginBottom: '40px',
              border: '2px solid rgba(255, 255, 255, 0.2)',
            }}
          >
            PM
          </div>

          <h1
            style={{
              fontSize: '85px',
              fontWeight: 800,
              color: 'white',
              marginBottom: '20px',
              textAlign: 'center',
              letterSpacing: '-0.03em',
            }}
          >
            Pranav Mehta
          </h1>
          
          <h2
            style={{
              fontSize: '42px',
              fontWeight: 500,
              color: '#a1a1aa', // zinc-400
              marginBottom: '80px',
              textAlign: 'center',
              letterSpacing: '-0.02em',
            }}
          >
            Full Stack & MERN Developer
          </h2>

          <div
            style={{
              display: 'flex',
              padding: '24px 48px',
              backgroundColor: 'rgba(34, 211, 238, 0.1)', // cyan tinted background
              borderRadius: '100px',
              border: '1px solid rgba(34, 211, 238, 0.3)',
              fontSize: '32px',
              fontWeight: 600,
              color: '#22d3ee',
              letterSpacing: '0.05em',
            }}
          >
            pranav-mehta-portfolio.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
