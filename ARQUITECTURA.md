# Arquitectura del POC — Reutilización de Componentes y Tokens desde Contentful

> **⚠️ Este es un Proof of Concept (POC)**
> Su único propósito es validar el enfoque técnico de: reutilización de componentes entre productos, personalización de marca mediante design tokens desde un CMS headless, y composición de layout dinámico desde Contentful.
> **No es código de producción.** No incluye autenticación, base de datos, integración con APIs de negocio, manejo de errores robusto ni optimizaciones de performance.

---

## Objetivo del POC

Demostrar en un ambiente local (y opcionalmente publicado en Vercel) que:

1. **Un mismo set de componentes React** puede alimentar dos productos con identidades visuales completamente distintas sin duplicar código.
2. **Los tokens de diseño** (colores, logo, tipografía, border-radius) se configuran en Contentful y se aplican en el frontend sin tocar el código.
3. **El layout de una página** puede componerse desde Contentful — el editor elige las secciones y el frontend las renderiza.

---

## Restricciones del POC

Estas limitaciones son intencionales y no representan la solución final:

- Sin autenticación ni sesiones de usuario
- Sin integración con MuleSoft, SICAS ni aseguradoras
- Sin base de datos ni persistencia de datos
- Sin pasarela de pagos
- Sin CI/CD ni pipeline de deploy automatizado
- Los datos de cotización son estáticos (hardcoded o mocks JSON locales)
- Sin manejo de errores avanzado ni estados de carga elaborados
- Sin pruebas automatizadas (unit/e2e)
- Contentful se usa solo en su tier gratuito (Free plan)
- Hosting en Vercel hobby plan (gratuito, sin SLA)

---

## Stack tecnológico

| Herramienta | Versión | Propósito | Costo |
|---|---|---|---|
| Node.js | 18 LTS o superior | Runtime local | Gratuito |
| npm workspaces | Incluido en npm 7+ | Gestión del monorepo | Gratuito |
| Turborepo | Latest | Orquestación de builds en el monorepo | Gratuito |
| React | 18 | UI framework de los componentes | Gratuito |
| Vite | 5 | Bundler para cada app | Gratuito |
| TypeScript | 5 | Tipado (opcional en POC, recomendado) | Gratuito |
| Contentful JS SDK | Latest | Cliente para consumir la Content Delivery API | Gratuito |
| Contentful (Free plan) | — | CMS headless para tokens y layout | **$0/mes** |
| Vercel (Hobby plan) | — | Hosting y deploy (opcional para demo) | **$0/mes** |
| GitHub | — | Repositorio del código | **$0/mes** |

**Costo total del POC: $0**

---

## Estructura del monorepo

```
poc-protg/
├── package.json              ← workspace root + scripts globales
├── turbo.json                ← configuración de Turborepo
├── .env.example              ← variables de entorno necesarias
│
├── packages/
│   └── ui/                   ← librería compartida de componentes
│       ├── package.json
│       ├── index.js          ← exports de todos los componentes
│       ├── components/
│       │   ├── Button.jsx
│       │   ├── Header.jsx
│       │   ├── InsuranceCard.jsx
│       │   ├── StepIndicator.jsx
│       │   └── PriceDisplay.jsx
│       └── hooks/
│           └── useBrandTokens.js   ← hook que consume Contentful
│
└── apps/
    ├── protg/                ← App 1: cotizador ProTG (azul corporativo)
    │   ├── package.json
    │   ├── vite.config.js
    │   ├── index.html
    │   └── src/
    │       ├── main.jsx
    │       ├── App.jsx
    │       └── pages/
    │           ├── Home.jsx
    │           └── Cotizador.jsx
    │
    └── agente-demo/          ← App 2: mismo cotizador, marca del agente
        ├── package.json
        ├── vite.config.js
        ├── index.html
        └── src/
            ├── main.jsx
            ├── App.jsx
            └── pages/
                ├── Home.jsx
                └── Cotizador.jsx
```

---

## Capa de componentes — packages/ui

### Propósito

`packages/ui` es la librería interna compartida. Ningún componente vive en las apps directamente — toda la UI reutilizable vive aquí.

### Componentes del POC

| Componente | Props principales | Qué demuestra |
|---|---|---|
| `<Header />` | `agentName`, `logoUrl` | El header cambia de logo y nombre según el agente |
| `<Button />` | `variant`, `children`, `onClick` | Los colores vienen de CSS variables, no de props |
| `<InsuranceCard />` | `aseguradora`, `precio`, `cobertura` | Misma tarjeta en ProTG y en el agente |
| `<StepIndicator />` | `steps`, `currentStep` | Barra de progreso del wizard reutilizada |
| `<PriceDisplay />` | `precio`, `moneda`, `periodo` | Display de precio con badge de descuento |

### Cómo consumen los tokens los componentes

Los componentes **no reciben colores como props**. En su lugar, todos los estilos dinámicos se definen como CSS variables en `:root`. El hook `useBrandTokens` escribe esas variables al montar la app.

```jsx
// packages/ui/components/Button.jsx
export function Button({ children, onClick, variant = 'primary' }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: variant === 'primary'
          ? 'var(--color-primary)'
          : 'transparent',
        color: variant === 'primary'
          ? '#ffffff'
          : 'var(--color-primary)',
        border: `2px solid var(--color-primary)`,
        borderRadius: 'var(--border-radius)',
        padding: '10px 24px',
        cursor: 'pointer',
        fontWeight: 600,
      }}
    >
      {children}
    </button>
  );
}
```

Cuando el token `primaryColor` en Contentful es `#1565C0` (ProTG), el botón es azul.
Cuando es `#C62828` (Seguros García), el mismo componente es rojo. Sin cambiar una línea de código.

---

## Capa de datos — Contentful

### Content type: `BrandConfig`

Este content type es el núcleo del POC. Define la identidad visual de cada "tenant" (ProTG o agente).

| Campo | ID del campo | Tipo | Descripción |
|---|---|---|---|
| Nombre del agente | `agentName` | Short text | "ProTG" / "Seguros García" |
| Color primario | `primaryColor` | Short text | Hex: "#1565C0" |
| Color secundario | `secondaryColor` | Short text | Hex: "#0D47A1" |
| URL del logo | `logoUrl` | Short text | URL pública del logo |
| Border radius | `borderRadius` | Short text | "8px" / "4px" / "16px" |
| Slug del agente | `slug` | Short text | "protg" / "agente-demo" |

### Content type: `PageLayout` (opcional — demuestra layout dinámico)

| Campo | ID del campo | Tipo | Descripción |
|---|---|---|---|
| Título de la página | `pageTitle` | Short text | Texto del hero |
| Secciones | `sections` | JSON object | Array de secciones en orden |
| Agente | `agent` | Reference → BrandConfig | A qué agente pertenece |

Ejemplo de `sections` como JSON:
```json
[
  { "type": "HeroBanner", "cta": "Cotiza ahora", "subtitle": "Seguros para tu auto" },
  { "type": "ProductCards", "products": ["Auto", "Vida", "Gastos Médicos"] },
  { "type": "CTAStrip", "text": "¿Tienes dudas? Escríbenos" }
]
```

### Entradas en Contentful para el POC

Creas dos entradas de `BrandConfig`:

**Entrada 1 — ProTG**
```
agentName: "ProTG"
primaryColor: "#1565C0"
secondaryColor: "#0D47A1"
logoUrl: "https://via.placeholder.com/120x40/1565C0/ffffff?text=ProTG"
borderRadius: "8px"
slug: "protg"
```

**Entrada 2 — Seguros García**
```
agentName: "Seguros García"
primaryColor: "#C62828"
secondaryColor: "#B71C1C"
logoUrl: "https://via.placeholder.com/120x40/C62828/ffffff?text=García"
borderRadius: "4px"
slug: "agente-demo"
```

---

## Hook de integración — useBrandTokens

```js
// packages/ui/hooks/useBrandTokens.js
import { createClient } from 'contentful';
import { useEffect, useState } from 'react';

const client = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
});

export function useBrandTokens(slug) {
  const [tokens, setTokens] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .getEntries({
        content_type: 'brandConfig',
        'fields.slug': slug,
        limit: 1,
      })
      .then((res) => {
        if (res.items.length > 0) {
          const fields = res.items[0].fields;
          // Aplicar CSS variables en :root
          document.documentElement.style.setProperty('--color-primary', fields.primaryColor);
          document.documentElement.style.setProperty('--color-secondary', fields.secondaryColor);
          document.documentElement.style.setProperty('--border-radius', fields.borderRadius);
          setTokens(fields);
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  return { tokens, loading };
}
```

### Cómo lo usa cada app

```jsx
// apps/protg/src/App.jsx
import { useBrandTokens } from '@poc/ui/hooks/useBrandTokens';
import { Header, Button } from '@poc/ui';

export default function App() {
  const { tokens, loading } = useBrandTokens('protg');
  if (loading) return <div>Cargando...</div>;
  return (
    <>
      <Header agentName={tokens.agentName} logoUrl={tokens.logoUrl} />
      {/* resto de la app — los colores vienen de CSS vars */}
    </>
  );
}
```

```jsx
// apps/agente-demo/src/App.jsx — MISMO CÓDIGO, distinto slug
import { useBrandTokens } from '@poc/ui/hooks/useBrandTokens';
import { Header, Button } from '@poc/ui';

export default function App() {
  const { tokens, loading } = useBrandTokens('agente-demo');  // ← solo cambia el slug
  if (loading) return <div>Cargando...</div>;
  return (
    <>
      <Header agentName={tokens.agentName} logoUrl={tokens.logoUrl} />
    </>
  );
}
```

---

## Variables de entorno

Crea un archivo `.env` en cada app (o en el root con dotenv):

```bash
# .env (en apps/protg y apps/agente-demo)
VITE_CONTENTFUL_SPACE_ID=tu_space_id_aqui
VITE_CONTENTFUL_ACCESS_TOKEN=tu_access_token_aqui
```

Obtienes estos valores en: Contentful → Settings → API keys → Content Delivery API

> **Importante:** Agrega `.env` a tu `.gitignore`. Nunca subas credenciales al repositorio.

---

## Flujo de datos en el POC

```
Usuario abre apps/protg en el browser
        ↓
App llama a useBrandTokens('protg')
        ↓
SDK de Contentful hace GET a:
https://cdn.contentful.com/spaces/{spaceId}/entries?content_type=brandConfig&fields.slug=protg
        ↓
Contentful devuelve los campos de la entrada "ProTG"
        ↓
useBrandTokens escribe CSS variables en document.documentElement:
  --color-primary: #1565C0
  --color-secondary: #0D47A1
  --border-radius: 8px
        ↓
Todos los componentes de packages/ui leen esas variables automáticamente
        ↓
La app se renderiza en azul ProTG con el logo de ProTG
```

El flujo es idéntico para `apps/agente-demo` con el slug `agente-demo` — pero los tokens son distintos y la app se renderiza en rojo Seguros García.

---

## Lo que demuestra este POC (y lo que no)

### ✅ Demuestra

- Reutilización real de componentes entre dos productos distintos
- Personalización de colores, logo y border-radius sin tocar código
- Contentful como fuente de verdad de la identidad visual
- La estructura del monorepo que se usaría en producción

### ❌ No demuestra (queda fuera del scope del POC)

- Cotizaciones reales de aseguradoras (requiere MuleSoft)
- Persistencia de leads o datos de usuario
- Autenticación del agente
- Webhook de Contentful para rebuild automático en producción
- Performance optimizada o SSR con Astro
- Manejo de múltiples locales o idiomas

---

## Diagrama de dependencias

```
apps/protg          apps/agente-demo
    │                     │
    └──────────┬───────────┘
               ↓
          packages/ui
          (componentes + hook)
               │
               ↓
          Contentful Free
          (BrandConfig entries)
               │
    ┌──────────┴──────────┐
    ↓                     ↓
Entry: protg       Entry: agente-demo
(azul #1565C0)     (rojo #C62828)
```
