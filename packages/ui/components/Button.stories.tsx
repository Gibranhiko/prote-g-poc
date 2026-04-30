import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: { children: 'Cotiza ahora', variant: 'primary' },
};

export const Outline: Story = {
  args: { children: '← Volver', variant: 'outline' },
};

export const Continuar: Story = {
  args: { children: 'Continuar →', variant: 'primary' },
};
