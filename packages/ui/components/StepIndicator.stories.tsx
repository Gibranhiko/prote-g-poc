import type { Meta, StoryObj } from '@storybook/react';
import { StepIndicator } from './StepIndicator';

const meta: Meta<typeof StepIndicator> = {
  title: 'UI/StepIndicator',
  component: StepIndicator,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof StepIndicator>;

export const ConValidacion: Story = {
  args: {
    steps: ['Datos', 'Vehículo', 'Validación', 'Resultados', 'Pago'],
    currentStep: 2,
  },
};

export const SinValidacion: Story = {
  args: {
    steps: ['Datos', 'Vehículo', 'Resultados', 'Pago'],
    currentStep: 2,
  },
};

export const PrimerPaso: Story = {
  args: {
    steps: ['Datos', 'Vehículo', 'Validación', 'Resultados', 'Pago'],
    currentStep: 0,
  },
};

export const UltimoPaso: Story = {
  args: {
    steps: ['Datos', 'Vehículo', 'Validación', 'Resultados', 'Pago'],
    currentStep: 4,
  },
};
