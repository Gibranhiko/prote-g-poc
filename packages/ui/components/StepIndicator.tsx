interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
}

export function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '16px 0', flexWrap: 'wrap' }}>
      {steps.map((step, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '28px', height: '28px', borderRadius: '50%',
            backgroundColor: i <= currentStep ? 'var(--color-primary)' : '#e0e0e0',
            color: i <= currentStep ? '#fff' : '#888',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: '13px',
            flexShrink: 0,
          }}>
            {i + 1}
          </div>
          <span style={{
            fontSize: '12px',
            color: i <= currentStep ? 'var(--color-primary)' : '#888',
            fontWeight: i === currentStep ? 700 : 400,
          }}>
            {step}
          </span>
          {i < steps.length - 1 && (
            <div style={{
              width: '32px', height: '2px',
              backgroundColor: i < currentStep ? 'var(--color-primary)' : '#e0e0e0',
            }} />
          )}
        </div>
      ))}
    </div>
  );
}
