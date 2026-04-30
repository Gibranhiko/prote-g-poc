# Dev Plan — POC Canales Digitales

> **⚠️ Scope del POC:** Validar reutilización de componentes, design tokens desde Contentful y layout dinámico. No es código de producción. Estimado: 3 días de trabajo (~15 horas).

---

## Prerequisitos — Instala esto antes de empezar

```bash
# Verifica que tienes Node 18 o superior
node --version   # debe decir v18.x.x o superior

# Verifica npm 8 o superior
npm --version    # debe decir 8.x.x o superior

# Si no tienes Node, descárgalo de: https://nodejs.org (versión LTS)
```

Cuentas que necesitas crear antes del Día 1 (todas gratuitas):

- [ ] **Contentful** → https://www.contentful.com/sign-up/ (Free plan)
- [ ] **GitHub** → https://github.com (si no tienes)
- [ ] **Vercel** → https://vercel.com/signup (conecta con tu GitHub) — opcional, solo para demo público

---

## DÍA 1 — Monorepo + Componentes base (~5 hrs)

### Paso 1 · Crear el monorepo (30 min)

```bash
# Crear la carpeta raíz
mkdir poc-protg && cd poc-protg

# Inicializar git
git init

# Crear package.json del workspace root
npm init -y
```

Edita el `package.json` del root para activar workspaces:

```json
{
  "name": "poc-protg",
  "private": true,
  "workspaces": [
    "packages/*",
    "apps/*"
  ],
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build"
  }
}
```

```bash
# Instalar Turborepo
npm install turbo --save-dev --workspace-root
```

Crea `turbo.json` en el root:

```json
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "dev": {
      "persistent": true,
      "cache": false
    },
    "build": {
      "outputs": ["dist/**"]
    }
  }
}
```

Crea `.gitignore` en el root:

```
node_modules
dist
.env
.env.local
.turbo
```

---

### Paso 2 · Crear packages/ui (1.5 hrs)

```bash
mkdir -p packages/ui/components packages/ui/hooks
```

Crea `packages/ui/package.json`:

```json
{
  "name": "@poc/ui",
  "version": "0.0.1",
  "private": true,
  "main": "./index.js",
  "dependencies": {
    "react": "^18.0.0"
  },
  "peerDependencies": {
    "react": "^18.0.0"
  }
}
```

Crea `packages/ui/components/Header.jsx`:

```jsx
export function Header({ agentName, logoUrl }) {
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
```

Crea `packages/ui/components/Button.jsx`:

```jsx
export function Button({ children, onClick, variant = 'primary' }) {
  const isPrimary = variant === 'primary';
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: isPrimary ? 'var(--color-primary)' : 'transparent',
        color: isPrimary ? '#fff' : 'var(--color-primary)',
        border: '2px solid var(--color-primary)',
        borderRadius: 'var(--border-radius)',
        padding: '10px 24px',
        fontWeight: 600,
        cursor: 'pointer',
        fontSize: '15px',
        transition: 'opacity 0.15s',
      }}
    >
      {children}
    </button>
  );
}
```

Crea `packages/ui/components/InsuranceCard.jsx`:

```jsx
export function InsuranceCard({ aseguradora, precio, cobertura, onSelect }) {
  return (
    <div style={{
      border: '1.5px solid var(--color-primary)',
      borderRadius: 'var(--border-radius)',
      padding: '20px',
      width: '220px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    }}>
      <div style={{ fontWeight: 700, fontSize: '16px', color: 'var(--color-primary)' }}>
        {aseguradora}
      </div>
      <div style={{ fontSize: '24px', fontWeight: 800, color: '#1a1a2e' }}>
        ${precio.toLocaleString()} <span style={{ fontSize: '13px', fontWeight: 400 }}>MXN/año</span>
      </div>
      <div style={{ fontSize: '13px', color: '#546e7a' }}>{cobertura}</div>
      <Button onClick={onSelect}>Seleccionar</Button>
    </div>
  );
}
```

Crea `packages/ui/components/StepIndicator.jsx`:

```jsx
export function StepIndicator({ steps, currentStep }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '16px 0' }}>
      {steps.map((step, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '28px', height: '28px', borderRadius: '50%',
            backgroundColor: i <= currentStep ? 'var(--color-primary)' : '#e0e0e0',
            color: i <= currentStep ? '#fff' : '#888',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 700, fontSize: '13px',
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
            <div style={{ width: '32px', height: '2px', backgroundColor: i < currentStep ? 'var(--color-primary)' : '#e0e0e0' }} />
          )}
        </div>
      ))}
    </div>
  );
}
```

Crea `packages/ui/index.js`:

```js
export { Header } from './components/Header.jsx';
export { Button } from './components/Button.jsx';
export { InsuranceCard } from './components/InsuranceCard.jsx';
export { StepIndicator } from './components/StepIndicator.jsx';
export { useBrandTokens } from './hooks/useBrandTokens.js';
```

---

### Paso 3 · Crear las dos apps (2 hrs)

```bash
# App 1: protg
npm create vite@latest apps/protg -- --template react
cd apps/protg
```

Edita `apps/protg/package.json` para agregar la dependencia local:

```json
{
  "name": "app-protg",
  "dependencies": {
    "@poc/ui": "*",
    "contentful": "^10.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  }
}
```

```bash
# Vuelve al root e instala todo
cd ../..
npm install
```

```bash
# App 2: agente-demo (mismo proceso)
npm create vite@latest apps/agente-demo -- --template react
```

Edita `apps/agente-demo/package.json` igual que el anterior.

```bash
# Instala desde el root
npm install
```

---

### Checkpoint Día 1 ✓

```bash
# Desde el root, arranca ambas apps
npm run dev
```

Deberías ver dos servidores corriendo:
- `apps/protg` → http://localhost:5173
- `apps/agente-demo` → http://localhost:5174

Aún sin Contentful — solo las apps de Vite por defecto. El Día 2 las conectamos.

---

## DÍA 2 — Contentful + Hook de tokens (~4 hrs)

### Paso 4 · Configurar Contentful (1 hr)

1. Entra a https://app.contentful.com
2. Crea un nuevo Space (Free) — nombre: "poc-protg"
3. Ve a **Content model** → **Add content type**
4. Nombre: `BrandConfig`, API identifier: `brandConfig`
5. Agrega estos campos:

| Field name | Field ID | Type |
|---|---|---|
| Agent Name | `agentName` | Short text |
| Primary Color | `primaryColor` | Short text |
| Secondary Color | `secondaryColor` | Short text |
| Logo URL | `logoUrl` | Short text |
| Border Radius | `borderRadius` | Short text |
| Slug | `slug` | Short text (único) |

6. Guarda el content type.

7. Ve a **Content** → **Add entry** → `BrandConfig`:

**Entrada 1 — ProTG:**
```
agentName:      ProTG
primaryColor:   #1565C0
secondaryColor: #0D47A1
logoUrl:        https://placehold.co/120x40/1565C0/ffffff?text=ProTG
borderRadius:   8px
slug:           protg
```
Haz clic en **Publish**.

**Entrada 2 — Seguros García:**
```
agentName:      Seguros García
primaryColor:   #C62828
secondaryColor: #B71C1C
logoUrl:        https://placehold.co/120x40/C62828/ffffff?text=García
borderRadius:   4px
slug:           agente-demo
```
Haz clic en **Publish**.

8. Ve a **Settings → API keys** → **Add API key**
   - Copia el **Space ID** y el **Content Delivery API - access token**

---

### Paso 5 · Variables de entorno (15 min)

Crea `apps/protg/.env`:
```
VITE_CONTENTFUL_SPACE_ID=PEGA_TU_SPACE_ID
VITE_CONTENTFUL_ACCESS_TOKEN=PEGA_TU_ACCESS_TOKEN
VITE_BRAND_SLUG=protg
```

Crea `apps/agente-demo/.env`:
```
VITE_CONTENTFUL_SPACE_ID=PEGA_TU_SPACE_ID
VITE_CONTENTFUL_ACCESS_TOKEN=PEGA_TU_ACCESS_TOKEN
VITE_BRAND_SLUG=agente-demo
```

> El mismo Space ID y Access Token para ambas apps. El slug es lo único que cambia.

---

### Paso 6 · Crear el hook useBrandTokens (45 min)

Instala el SDK de Contentful en packages/ui:

```bash
npm install contentful --workspace=@poc/ui
```

Crea `packages/ui/hooks/useBrandTokens.js`:

```js
import { createClient } from 'contentful';
import { useEffect, useState } from 'react';

export function useBrandTokens(slug) {
  const [tokens, setTokens] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;

    const client = createClient({
      space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
      accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
    });

    client
      .getEntries({
        content_type: 'brandConfig',
        'fields.slug': slug,
        limit: 1,
      })
      .then((res) => {
        if (res.items.length === 0) {
          setError(`No se encontró BrandConfig con slug: ${slug}`);
          return;
        }

        const fields = res.items[0].fields;

        // Aplicar tokens como CSS variables en :root
        const root = document.documentElement;
        root.style.setProperty('--color-primary', fields.primaryColor);
        root.style.setProperty('--color-secondary', fields.secondaryColor);
        root.style.setProperty('--border-radius', fields.borderRadius || '8px');

        setTokens(fields);
      })
      .catch((err) => {
        console.error('Error cargando tokens desde Contentful:', err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  return { tokens, loading, error };
}
```

---

### Paso 7 · Conectar las apps (1.5 hrs)

Reemplaza `apps/protg/src/App.jsx` con:

```jsx
import { useBrandTokens, Header, Button, InsuranceCard, StepIndicator } from '@poc/ui';

const MOCK_COTIZACIONES = [
  { aseguradora: 'GNP',     precio: 8400,  cobertura: 'Cobertura amplia' },
  { aseguradora: 'AXA',     precio: 7200,  cobertura: 'Cobertura limitada' },
  { aseguradora: 'Qualitas', precio: 6800, cobertura: 'Responsabilidad civil' },
];

const STEPS = ['Datos', 'Vehículo', 'Resultados', 'Pago'];

export default function App() {
  const { tokens, loading, error } = useBrandTokens(
    import.meta.env.VITE_BRAND_SLUG
  );

  if (loading) return (
    <div style={{ padding: '40px', textAlign: 'center', color: '#888' }}>
      Cargando configuración...
    </div>
  );

  if (error) return (
    <div style={{ padding: '40px', color: 'red' }}>
      Error: {error}
    </div>
  );

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      <Header agentName={tokens.agentName} logoUrl={tokens.logoUrl} />

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 24px' }}>
        <StepIndicator steps={STEPS} currentStep={2} />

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
          <Button>Continuar con el pago →</Button>
        </div>

        <div style={{
          marginTop: '48px', padding: '16px', backgroundColor: '#fff',
          borderRadius: 'var(--border-radius)', border: '1px solid #e0e0e0',
          fontSize: '12px', color: '#888'
        }}>
          <strong>POC — Solo para demostración.</strong> Los datos de cotización son ficticios.
          Los colores y logo de esta app vienen de Contentful (entrada: {import.meta.env.VITE_BRAND_SLUG}).
        </div>
      </div>
    </div>
  );
}
```

Copia el mismo archivo a `apps/agente-demo/src/App.jsx`. Es **exactamente el mismo código**. La diferencia visual la genera el slug `.env` distinto apuntando a otra entrada en Contentful.

---

### Checkpoint Día 2 ✓

```bash
npm run dev
```

Abre los dos tabs:
- **http://localhost:5173** → ProTG en azul `#1565C0`
- **http://localhost:5174** → Seguros García en rojo `#C62828`

Prueba el "wow moment": entra a Contentful, cambia el `primaryColor` de Seguros García a `#2E7D32` (verde), haz Publish, y recarga el tab de agente-demo. La app se pone verde sin tocar código.

---

## DÍA 3 — Layout dinámico + Deploy + Demo (4 hrs)

### Paso 8 · Layout dinámico desde Contentful (opcional, 2 hrs)

Este paso es opcional pero demuestra el tercer punto del POC: que el orden y tipo de secciones de una página puede definirse desde el CMS.

En Contentful, agrega un nuevo content type `PageSection`:

| Field name | Field ID | Type | Opciones |
|---|---|---|---|
| Section type | `sectionType` | Short text | HeroBanner, ProductCards, CTAStrip |
| Título | `title` | Short text | — |
| Subtítulo | `subtitle` | Short text | — |
| CTA text | `ctaText` | Short text | — |

Luego en `BrandConfig` agrega un campo `sections` como **References, many** → `PageSection`.

En tu app, mapea las secciones a componentes:

```jsx
// packages/ui/components/DynamicPage.jsx
const SECTION_MAP = {
  HeroBanner: ({ title, subtitle, ctaText }) => (
    <div style={{ padding: '60px 24px', textAlign: 'center', backgroundColor: 'var(--color-primary)', color: '#fff' }}>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <Button onClick={() => {}}>{ctaText}</Button>
    </div>
  ),
  ProductCards: ({ title }) => (
    <div style={{ padding: '40px 24px' }}>
      <h2 style={{ color: 'var(--color-primary)' }}>{title}</h2>
      <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
        {['Auto', 'Vida', 'Gastos Médicos'].map(p => (
          <div key={p} style={{ padding: '20px', border: '1px solid var(--color-primary)',
            borderRadius: 'var(--border-radius)', fontWeight: 600, color: 'var(--color-primary)' }}>
            {p}
          </div>
        ))}
      </div>
    </div>
  ),
  CTAStrip: ({ title }) => (
    <div style={{ padding: '32px 24px', backgroundColor: '#1a1a2e', color: '#fff', textAlign: 'center' }}>
      <p style={{ margin: 0 }}>{title}</p>
    </div>
  ),
};

export function DynamicPage({ sections = [] }) {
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
```

---

### Paso 9 · Deploy en Vercel (30 min)

```bash
# Instala Vercel CLI
npm i -g vercel

# Desde la carpeta de la app (NO el root del monorepo)
cd apps/protg
vercel

# Sigue el wizard:
# - Link to existing project? No
# - Project name: poc-protg
# - Root directory: apps/protg   ← importante
# - Override build settings? No
```

Cuando Vercel pregunte por variables de entorno, agrega:
```
VITE_CONTENTFUL_SPACE_ID     = tu_space_id
VITE_CONTENTFUL_ACCESS_TOKEN = tu_access_token
VITE_BRAND_SLUG              = protg
```

Repite para `apps/agente-demo` con `VITE_BRAND_SLUG=agente-demo`.

Obtienes dos URLs públicas como:
- `https://poc-protg.vercel.app`
- `https://poc-agente-demo.vercel.app`

---

### Paso 10 · Smoke test del demo (30 min)

Checklist antes de mostrar al cliente:

- [ ] App ProTG carga con colores azul `#1565C0`
- [ ] App Agente Demo carga con colores rojo `#C62828`
- [ ] Las `InsuranceCard` se ven igual en ambas apps (mismo componente)
- [ ] El `StepIndicator` se ve igual en ambas apps
- [ ] Si cambias `primaryColor` en Contentful y recargas, el color cambia
- [ ] Los botones respetan el `borderRadius` configurado (8px vs 4px)
- [ ] El footer con nota "POC — Solo para demostración" es visible
- [ ] No hay errores en la consola del browser

---

### Paso 11 · Script del demo para el cliente (15 min)

Cuando le muestres el POC al cliente, sigue este orden:

1. **Abre los dos tabs** — muestra que visualmente son distintos
2. **Inspecciona el código** — muestra que `App.jsx` de ambas apps es idéntico
3. **Abre `packages/ui/components/InsuranceCard.jsx`** — muestra que hay un solo archivo
4. **Abre Contentful** — muestra las dos entradas de `BrandConfig`
5. **Cambia el color en vivo** — edita `primaryColor` de Seguros García, Publish, recarga el tab → el cambio aparece sin tocar código
6. **Explica la escala** — "esto mismo pero con 2,500 agentes — cada uno con su JSON en Contentful"

---

## Resumen del tiempo

| Día | Tareas | Horas |
|---|---|---|
| Día 1 | Monorepo + packages/ui + scaffolding apps | ~5 hrs |
| Día 2 | Contentful setup + hook + conectar apps | ~4 hrs |
| Día 3 | Layout dinámico + Vercel deploy + smoke test | ~4 hrs |
| Buffer | Debugging, ajustes, preparar demo | ~2 hrs |
| **Total** | | **~15 hrs** |

---

## Troubleshooting frecuente

**Error: `Cannot find module '@poc/ui'`**
```bash
# Desde el root del monorepo
npm install
# Si persiste, verifica que packages/ui/package.json tiene "name": "@poc/ui"
```

**Error de CORS en Contentful**
El SDK de Contentful funciona en el browser. Si ves errores de CORS, verifica que estás usando el **Content Delivery API token** (no el Management API token).

**Los colores no cambian al editar en Contentful**
El POC no tiene webhooks — los cambios solo se ven al recargar la página. En producción se configuran webhooks para rebuild automático.

**Vite no encuentra las variables `.env`**
Las variables deben empezar con `VITE_` para que Vite las exponga al browser. Verifica que el archivo se llama `.env` (no `.env.local`) y que reiniciaste el servidor de desarrollo.

**`npm run dev` solo arranca una app**
Turborepo corre ambas en paralelo. Si solo ves una, verifica que `turbo.json` tiene el task `dev` configurado y que ambas apps tienen `"dev"` en sus scripts.
