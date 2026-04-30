interface HeaderProps {
  agentName: string;
  logoUrl?: string;
}

export function Header({ agentName, logoUrl }: HeaderProps) {
  return (
    <header style={{
      backgroundColor: 'var(--color-primary)',
      padding: '12px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
    }}>
      {logoUrl && (
        <img src={logoUrl} alt={agentName} style={{ height: '36px' }} />
      )}
      <span style={{ color: '#fff', fontWeight: 700, fontSize: '18px' }}>
        {agentName}
      </span>
    </header>
  );
}
