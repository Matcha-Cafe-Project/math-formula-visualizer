import type { Meta, StoryObj } from "@storybook/react-vite";

import { TrigVisualizer } from "./trig-visualizer.tsx";

const meta = {
  title: "Components/TrigVisualizer",
  component: TrigVisualizer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A sine curve and a cosine curve over 720 degrees, with a unit circle showing the phase angle.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    amplitude: { control: { type: "number", min: 0.1, max: 5, step: 0.1 } },
    frequency: { control: { type: "number", min: 0.1, max: 5, step: 0.1 } },
    phase: { control: { type: "number", min: -180, max: 180, step: 1 } },
  },
  args: { amplitude: 1, frequency: 1, phase: 0 },
} satisfies Meta<typeof TrigVisualizer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FastAndShifted: Story = {
  args: { amplitude: 2, frequency: 2, phase: 45 },
};

export const LargeAndSlow: Story = {
  args: { amplitude: 5, frequency: 0.5, phase: -90 },
};
