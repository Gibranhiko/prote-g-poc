import type { Preview } from '@storybook/react';

const THEMES = {
  protg: {
    '--color-primary': '#1565C0',
    '--color-secondary': '#0D47A1',
    '--border-radius': '8px',
  },
  garcia: {
    '--color-primary': '#C62828',
    '--color-secondary': '#B71C1C',
    '--border-radius': '4px',
  },
};

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Brand theme',
      defaultValue: 'protg',
      toolbar: {
        title: 'Tema',
        icon: 'paintbrush',
        items: [
          { value: 'protg', title: 'ProTG (azul)' },
          { value: 'garcia', title: 'Seguros García (rojo)' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => {
      const tokens = THEMES[context.globals.theme as keyof typeof THEMES] ?? THEMES.protg;
      Object.entries(tokens).forEach(([key, val]) => {
        document.documentElement.style.setProperty(key, val);
      });
      return (
        <div style={{ fontFamily: 'Arial, sans-serif', padding: '24px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    backgrounds: { disable: true },
  },
};

export default preview;
