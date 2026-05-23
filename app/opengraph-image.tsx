import { ImageResponse } from 'next/og';
import { readFile } from 'fs/promises';
import path from 'path';

export const alt = 'Maria Juanita';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const logoPath = path.join(process.cwd(), 'public', 'MariaJuanita.jpeg');
  const logoData = await readFile(logoPath);
  const logoBase64 = `data:image/jpeg;base64,${logoData.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          background: '#284139',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
        }}
      >
        {/* Real logo */}
        <img
          src={logoBase64}
          width={140}
          height={140}
          style={{
            borderRadius: '50%',
            border: '3px solid #809076',
            objectFit: 'cover',
            marginBottom: 36,
          }}
        />

        {/* Heading */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: '#F8D794',
            marginBottom: 20,
            letterSpacing: '-1px',
          }}
        >
          Maria Juanita
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: '#809076',
            textAlign: 'center',
            maxWidth: 800,
            lineHeight: 1.4,
            marginBottom: 36,
          }}
        >
          Curated events · Island adventures · Private chef experiences
        </div>

        {/* CTA pill */}
        <div
          style={{
            padding: '14px 36px',
            background: '#BB6830',
            borderRadius: 12,
            fontSize: 24,
            color: '#F8D794',
            fontWeight: 600,
          }}
        >
          Follow us on Instagram ✨
        </div>

        {/* Bottom border accent */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 6,
            background: '#BB6830',
          }}
        />
      </div>
    ),
    { ...size },
  );
}