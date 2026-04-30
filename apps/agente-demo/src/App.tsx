import { useBrandTokens, Header, Button, InsuranceCard, StepIndicator, DynamicPage } from '@poc/ui';
import type { Cotizacion } from '@poc/ui';

const MOCK_COTIZACIONES: Cotizacion[] = [
  { aseguradora: 'GNP',      precio: 8400, cobertura: 'Cobertura amplia' },
  { aseguradora: 'AXA',      precio: 7200, cobertura: 'Cobertura limitada' },
  { aseguradora: 'Qualitas', precio: 6800, cobertura: 'Responsabilidad civil' },
];

const ALL_STEPS = ['Datos', 'Vehículo', 'Validación', 'Resultados', 'Pago'];

export default function App() {
  const { tokens, loading, error } = useBrandTokens(import.meta.env.VITE_BRAND_SLUG);

  if (loading) return (
    <div style={{ padding: '40px', textAlign: 'center', color: '#888' }}>
      Cargando configuración...
    </div>
  );

  if (error || !tokens) return (
    <div style={{ padding: '40px', color: 'red' }}>
      Error: {error ?? 'No se pudo cargar la configuración'}
    </div>
  );

  const steps = tokens.visibleSteps?.length
    ? ALL_STEPS.filter(s => tokens.visibleSteps!.includes(s))
    : ALL_STEPS;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Header agentName={tokens.agentName} logoUrl={tokens.logoUrl} />

      {tokens.sections && tokens.sections.length > 0 && (
        <DynamicPage sections={tokens.sections} />
      )}

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
        <StepIndicator steps={steps} currentStep={2} />

        <h2 style={{ color: '#1a1a2e', marginTop: '24px' }}>
          Resultados de tu cotización
        </h2>
        <p style={{ color: '#546e7a' }}>
          Encontramos {MOCK_COTIZACIONES.length} opciones para ti
        </p>

        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginTop: '24px' }}>
          {MOCK_COTIZACIONES.map((c, i) => (
            <InsuranceCard
              key={i}
              aseguradora={c.aseguradora}
              precio={c.precio}
              cobertura={c.cobertura}
              onSelect={() => alert(`Seleccionaste ${c.aseguradora}`)}
            />
          ))}
        </div>

        <div style={{ marginTop: '32px', display: 'flex', gap: '12px' }}>
          <Button variant="outline">← Volver</Button>
          <Button>Continuar →</Button>
        </div>

        <div style={{
          marginTop: '48px', padding: '16px', backgroundColor: '#fff',
          borderRadius: 'var(--border-radius)', border: '1px solid #e0e0e0',
          fontSize: '12px', color: '#888',
        }}>
          <strong>POC — Solo para demostración.</strong> Datos ficticios.
          Colores y layout desde Contentful (slug: <code>{import.meta.env.VITE_BRAND_SLUG}</code>).
        </div>
      </div>
    </div>
  );
}
