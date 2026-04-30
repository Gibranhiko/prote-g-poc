interface PriceDisplayProps {
  precio: number;
  moneda?: string;
  periodo?: string;
  descuento?: number;
}

export function PriceDisplay({ precio, moneda = 'MXN', periodo = 'año', descuento }: PriceDisplayProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
      <span style={{ fontSize: '28px', fontWeight: 800, color: 'var(--color-primary)' }}>
        ${precio.toLocaleString('es-MX')}
      </span>
      <span style={{ fontSize: '14px', color: '#546e7a' }}>{moneda}/{periodo}</span>
      {descuento !== undefined && (
        <span style={{
          backgroundColor: 'var(--color-primary)',
          color: '#fff',
          fontSize: '11px',
          fontWeight: 700,
          padding: '2px 8px',
          borderRadius: 'var(--border-radius)',
        }}>
          -{descuento}%
        </span>
      )}
    </div>
  );
}
