import { ImageResponse } from 'next/og';
import { getLocaleContent } from '@/lib/i18n';

export const runtime = 'edge';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

type Params = {
  params: Promise<{ locale: string }>;
};

export default async function Image({ params }: Params) {
  const { locale } = await params;
  const content = getLocaleContent(locale as 'pt' | 'en' | 'es');

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          backgroundColor: '#0a0a0a',
          padding: '80px',
          fontFamily: 'system-ui, sans-serif',
          position: 'relative',
        }}
      >
        {/* Background gradient blobs */}
        <div
          style={{
            position: 'absolute',
            top: '25%',
            left: '-10%',
            width: '512px',
            height: '512px',
            background: 'rgba(0, 255, 227, 0.1)',
            borderRadius: '50%',
            filter: 'blur(140px)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '25%',
            right: '-10%',
            width: '512px',
            height: '512px',
            background: 'rgba(0, 255, 227, 0.05)',
            borderRadius: '50%',
            filter: 'blur(140px)',
          }}
        />

        {/* Nome */}
        <div
          style={{
            fontSize: '80px',
            fontWeight: 900,
            color: '#00FFE3',
            marginBottom: '32px',
            letterSpacing: '-0.02em',
            position: 'relative',
          }}
        >
          RENAN FOCHETTO
        </div>

        {/* Título */}
        <div
          style={{
            fontSize: '36px',
            fontWeight: 700,
            color: '#fafafa',
            textAlign: 'left',
            marginBottom: '20px',
            lineHeight: 1.3,
            position: 'relative',
          }}
        >
          {content.hero.title}
        </div>

        {/* Descrição */}
        <div
          style={{
            fontSize: '22px',
            color: '#a3a3a3',
            textAlign: 'left',
            maxWidth: '900px',
            lineHeight: 1.5,
            position: 'relative',
          }}
        >
          {content.metadata.description}
        </div>

        {/* URL */}
        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            left: '80px',
            fontSize: '20px',
            color: '#00FFE3',
            fontWeight: 600,
          }}
        >
          renanfochetto.dev
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
