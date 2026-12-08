import type { Meta, StoryObj } from "@storybook/react-vite";

import { DistanceVisualizer } from "./distance-visualizer.tsx";

const meta = {
  title: "Components/DistanceVisualizer",
  component: DistanceVisualizer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Two points on a coordinate grid, the line between them, the delta x and delta y legs, and the midpoint.",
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
  args: {
    p1: { x: -4, y: -2 },
    p2: { x: 3, y: 4 },
    onChange: () => {},
  },
} satisfies Meta<typeof DistanceVisualizer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const OppositeCorners: Story = {
  args: { p1: { x: -8, y: -8 }, p2: { x: 8, y: 8 } },
};

export const Horizontal: Story = {
  args: { p1: { x: -6, y: 2 }, p2: { x: 6, y: 2 } },
};

export const SamePoint: Story = {
  args: { p1: { x: 1, y: 1 }, p2: { x: 1, y: 1 } },
};
