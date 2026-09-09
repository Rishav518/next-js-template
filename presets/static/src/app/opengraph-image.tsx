import { ImageResponse } from 'next/og';
import { siteConfig } from '@/config/site';

export const alt = siteConfig.name;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Rendered once at build time and written into `out/` as a PNG. */
export const dynamic = 'force-static';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        gap: 24,
        padding: 96,
        background: '#0a0a0a',
        color: '#fafafa',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -2 }}>
        {siteConfig.name}
      </div>
      <div style={{ fontSize: 32, color: '#a1a1aa', maxWidth: 900 }}>
        {siteConfig.description}
      </div>
    </div>,
    size
  );
}
