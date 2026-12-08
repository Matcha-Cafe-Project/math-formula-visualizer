import type { Meta, StoryObj } from "@storybook/react-vite";

import { QuadraticVisualizer } from "./quadratic-visualizer.tsx";

const meta = {
  title: "Components/QuadraticVisualizer",
  component: QuadraticVisualizer,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A plotted parabola with its roots and vertex. The y axis rescales so the whole curve stays in view.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-2xl">
        <Story />
      </div>
    ),
  ],
  argTypes: {
    a: { control: { type: "number", min: 0.1, max: 5, step: 0.1 } },
    b: { control: { type: "number", min: -20, max: 20, step: 0.1 } },
    c: { control: { type: "number", min: -20, max: 20, step: 0.1 } },
  },
  args: { a: 1, b: 0, c: -4 },
} satisfies Meta<typeof QuadraticVisualizer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const NoRealRoots: Story = { args: { a: 1, b: 0, c: 4 } };

export const DoubleRoot: Story = { args: { a: 1, b: -4, c: 4 } };

export const WideAndShallow: Story = { args: { a: 0.2, b: -1, c: -3 } };
