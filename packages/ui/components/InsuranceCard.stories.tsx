import type { Meta, StoryObj } from '@storybook/react';
import { InsuranceCard } from './InsuranceCard';

const meta: Meta<typeof InsuranceCard> = {
  title: 'UI/InsuranceCard',
  component: InsuranceCard,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof InsuranceCard>;

export const GNP: Story = {
  args: {
    aseguradora: 'GNP',
    precio: 8400,
    cobertura: 'Cobertura amplia',
  },
};

export const AXA: Story = {
  args: {
    aseguradora: 'AXA',
    precio: 7200,
    cobertura: 'Cobertura limitada',
  },
};

export const Qualitas: Story = {
  args: {
    aseguradora: 'Qualitas',
    precio: 6800,
    cobertura: 'Responsabilidad civil',
  },
};

export const TresOpciones: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
      <InsuranceCard aseguradora="GNP"      precio={8400} cobertura="Cobertura amplia" />
      <InsuranceCard aseguradora="AXA"      precio={7200} cobertura="Cobertura limitada" />
      <InsuranceCard aseguradora="Qualitas" precio={6800} cobertura="Responsabilidad civil" />
    </div>
  ),
};
