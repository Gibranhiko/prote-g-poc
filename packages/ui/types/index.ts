export interface BrandTokens {
  agentName: string;
  primaryColor: string;
  secondaryColor: string;
  logoUrl: string;
  borderRadius: string;
  slug: string;
  sections?: ContentfulSection[];
  visibleSteps?: string[];
}

export interface ContentfulAsset {
  fields: {
    title?: string;
    file: {
      url: string;
      contentType: string;
    };
  };
}

export interface ContentfulSection {
  fields: {
    sectionType: 'HeroBanner' | 'ProductCards' | 'CTAStrip';
    title?: string;
    subtitle?: string;
    ctaText?: string;
    images?: ContentfulAsset[];
    products?: string[];
  };
}

export interface Cotizacion {
  aseguradora: string;
  precio: number;
  cobertura: string;
}
