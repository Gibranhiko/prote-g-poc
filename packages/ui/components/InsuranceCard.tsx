import { Button } from './Button';

interface InsuranceCardProps {
  aseguradora: string;
  precio: number;
  cobertura: string;
  onSelect?: () => void;
}

export function InsuranceCard({ aseguradora, precio, cobertura, onSelect }: InsuranceCardProps) {
  return (
    <div style={{
      border: '1.5px solid var(--color-primary)',
      borderRadius: 'var(--border-radius)',
      padding: '20px',
      width: '220px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      backgroundColor: '#fff',
    }}>
      <div style={{ fontWeight: 700, fontSize: '16px', color: 'var(--color-primary)' }}>
        {aseguradora}
      </div>
      <div style={{ fontSize: '24px', fontWeight: 800, color: '#1a1a2e' }}>
        ${precio.toLocaleString('es-MX')}
        <span style={{ fontSize: '13px', fontWeight: 400 }}> MXN/año</span>
      </div>
      <div style={{ fontSize: '13px', color: '#546e7a' }}>{cobertura}</div>
      <Button onClick={onSelect}>Seleccionar</Button>
    </div>
  );
}
