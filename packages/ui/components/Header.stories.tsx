import type { Meta, StoryObj } from '@storybook/react';
import { Header } from './Header';

const meta: Meta<typeof Header> = {
  title: 'UI/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof Header>;

export const ConLogo: Story = {
  args: {
    agentName: 'ProTG',
    logoUrl: 'https://placehold.co/120x40/ffffff/1565C0?text=ProTG',
  },
};

export const SinLogo: Story = {
  args: {
    agentName: 'Seguros García',
  },
};
