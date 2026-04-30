import { useState, useEffect } from 'react';
import { Button } from './Button';
import type { ContentfulSection } from '../types';

interface DynamicPageProps {
  sections: ContentfulSection[];
}

function HeroBanner({ title, subtitle, ctaText, images }: ContentfulSection['fields']) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const timer = setInterval(() => setCurrent(i => (i + 1) % images.length!), 3500);
    return () => clearInterval(timer);
  }, [images]);

  const imageUrl = images?.[current]?.fields?.file?.url
    ? `https:${images[current].fields.file.url}`
    : undefined;

  return (
    <div style={{ position: 'relative', minHeight: '340px', overflow: 'hidden', backgroundColor: 'var(--color-primary)' }}>
      {images?.map((img, i) => {
        const url = img.fields?.file?.url ? `https:${img.fields.file.url}` : undefined;
        return url ? (
          <div
            key={i}
            style={{
              position: 'absolute', inset: 0,
              backgroundImage: `url(${url})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: i === current ? 1 : 0,
              transition: 'opacity 0.7s ease',
            }}
          />
        ) : null;
      })}

      {imageUrl && (
        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)' }} />
      )}

      <div style={{
        position: 'relative', zIndex: 1,
        textAlign: 'center', padding: '80px 24px 60px',
        color: '#fff',
      }}>
        {title && <h1 style={{ margin: '0 0 16px', fontSize: '2.2rem' }}>{title}</h1>}
        {subtitle && <p style={{ margin: '0 0 28px', opacity: 0.9, fontSize: '1.1rem' }}>{subtitle}</p>}
        {ctaText && <Button>{ctaText}</Button>}
      </div>

      {images && images.length > 1 && (
        <div style={{
          position: 'absolute', bottom: '20px', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', gap: '8px', zIndex: 2,
        }}>
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: '10px', height: '10px', borderRadius: '50%', border: 'none', padding: 0,
                backgroundColor: i === current ? '#fff' : 'rgba(255,255,255,0.4)',
                cursor: 'pointer', transition: 'background-color 0.3s',
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const ProductCards = ({ title, products }: ContentfulSection['fields']) => {
  const list = products && products.length > 0
    ? products
    : ['Auto', 'Vida', 'Gastos Médicos'];

  return (
    <div style={{ padding: '40px 24px' }}>
      {title && <h2 style={{ color: 'var(--color-primary)', marginTop: 0 }}>{title}</h2>}
      <div style={{ display: 'flex', gap: '16px', marginTop: '16px', flexWrap: 'wrap' }}>
        {list.map((p) => (
          <div key={p} style={{
            padding: '20px', border: '1px solid var(--color-primary)',
            borderRadius: 'var(--border-radius)', fontWeight: 600,
            color: 'var(--color-primary)', cursor: 'pointer',
          }}>
            {p}
          </div>
        ))}
      </div>
    </div>
  );
};

const CTAStrip = ({ title }: ContentfulSection['fields']) => (
  <div style={{ padding: '32px 24px', backgroundColor: '#1a1a2e', color: '#fff', textAlign: 'center' }}>
    {title && <p style={{ margin: 0, fontSize: '18px' }}>{title}</p>}
  </div>
);

const SECTION_MAP = { HeroBanner, ProductCards, CTAStrip } as const;

export function DynamicPage({ sections }: DynamicPageProps) {
  return (
    <div>
      {sections.map((section, i) => {
        const Component = SECTION_MAP[section.fields.sectionType];
        if (!Component) return null;
        return <Component key={i} {...section.fields} />;
      })}
    </div>
  );
}
