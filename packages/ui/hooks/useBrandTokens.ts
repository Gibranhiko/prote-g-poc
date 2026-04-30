import { createClient } from 'contentful';
import { useEffect, useState } from 'react';
import type { BrandTokens } from '../types';

export function useBrandTokens(slug: string) {
  const [tokens, setTokens] = useState<BrandTokens | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;

    const client = createClient({
      space: import.meta.env.VITE_CONTENTFUL_SPACE_ID as string,
      accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN as string,
    });

    client
      .getEntries({
        content_type: 'brandConfig',
        'fields.slug': slug,
        limit: 1,
        include: 2,
      })
      .then((res) => {
        if (res.items.length === 0) {
          setError(`No se encontró BrandConfig con slug: ${slug}`);
          return;
        }

        const fields = res.items[0].fields as unknown as BrandTokens;
        const root = document.documentElement;
        root.style.setProperty('--color-primary', fields.primaryColor);
        root.style.setProperty('--color-secondary', fields.secondaryColor);
        root.style.setProperty('--border-radius', fields.borderRadius ?? '8px');

        setTokens(fields);
      })
      .catch((err: Error) => {
        console.error('Error cargando tokens desde Contentful:', err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  return { tokens, loading, error };
}
