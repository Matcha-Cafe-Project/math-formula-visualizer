import type { Meta, StoryObj } from "@storybook/react-vite";

import { CircleVisualizer } from "./circle-visualizer.tsx";

const meta = {
  title: "Components/CircleVisualizer",
  component: CircleVisualizer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A circle drawn to scale against a fixed grid, with the radius marked from the centre.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    radius: { control: { type: "number", min: 0.1, max: 50, step: 0.1 } },
  },
  args: { radius: 8 },
} satisfies Meta<typeof CircleVisualizer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Small: Story = { args: { radius: 0.5 } };

export const Large: Story = { args: { radius: 50 } };
