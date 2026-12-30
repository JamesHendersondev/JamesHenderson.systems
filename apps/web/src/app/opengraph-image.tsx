import { ImageResponse } from 'next/og';

export const alt = 'James Henderson — Full-Stack Software Engineer';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

const OpenGraphImage = () => {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        backgroundColor: '#000000',
        padding: '72px 80px',
        color: '#ffffff',
        border: '1px solid #27272a',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '22px',
            color: '#4d73ff',
            fontWeight: 700,
            letterSpacing: '2px',
          }}
        >
          <span>JAMES.SYSTEMS</span>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            border: '1px solid #27272a',
            borderRadius: '8px',
            padding: '8px 18px',
            fontSize: '18px',
            color: '#a1a1aa',
          }}
        >
          <span>{'COLOMBO, LK // UTC+5:30'}</span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        <div
          style={{
            display: 'flex',
            fontSize: '72px',
            fontWeight: 800,
            letterSpacing: '-1px',
            lineHeight: 1.05,
            color: '#ffffff',
          }}
        >
          <span>JAMES HENDERSON</span>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: '36px',
            fontWeight: 600,
            color: '#4d73ff',
          }}
        >
          <span>Full-Stack Software Engineer</span>
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: '24px',
            color: '#a1a1aa',
            maxWidth: '900px',
            lineHeight: 1.4,
          }}
        >
          <span>
            Distributed TypeScript Backends, Relational Systems, Strict Validation &amp; Next.js
            Interfaces.
          </span>
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderTop: '1px solid #27272e',
          paddingTop: '24px',
          fontSize: '18px',
          color: '#71717a',
        }}
      >
        <span>{'TYPESCRIPT 7 STRICT // NEXT.JS 16 // HONO V4 // NEON POSTGRES'}</span>
        <span style={{ color: '#10b981', fontWeight: 700 }}>github.com/JamesHendersondev</span>
      </div>
    </div>,
    {
      ...size,
    },
  );
};

export default OpenGraphImage;
