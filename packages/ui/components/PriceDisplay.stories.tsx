import type { Meta, StoryObj } from '@storybook/react';
import { PriceDisplay } from './PriceDisplay';

const meta: Meta<typeof PriceDisplay> = {
  title: 'UI/PriceDisplay',
  component: PriceDisplay,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof PriceDisplay>;

export const Simple: Story = {
  args: { precio: 8400 },
};

export const ConDescuento: Story = {
  args: { precio: 7140, descuento: 15 },
};

export const PeriodoMensual: Story = {
  args: { precio: 700, moneda: 'MXN', periodo: 'mes' },
};
