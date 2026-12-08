import type { Meta, StoryObj } from "@storybook/react-vite";

import { LineVisualizer } from "./line-visualizer.tsx";

const meta = {
  title: "Components/LineVisualizer",
  component: LineVisualizer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A plotted line with a rise over run triangle between x = 1 and x = 2.",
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
    slope: { control: { type: "number", min: -5, max: 5, step: 0.1 } },
    intercept: { control: { type: "number", min: -10, max: 10, step: 0.1 } },
  },
  args: { slope: 1, intercept: 0 },
} satisfies Meta<typeof LineVisualizer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NegativeSlope: Story = {
  args: { slope: -2, intercept: 3 },
};

export const Flat: Story = {
  args: { slope: 0, intercept: -4 },
};

export const Steep: Story = {
  args: { slope: 4, intercept: -1 },
};
