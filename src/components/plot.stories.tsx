import type { Meta, StoryObj } from "@storybook/react-vite";

import { Plot } from "./plot.tsx";

const meta = {
  title: "Components/Plot",
  component: Plot,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A dark SVG plot with grid lines and labelled axes. It converts data coordinates to screen coordinates so a page can draw curves and points without repeating the scaling.",
      },
    },
  },
} satisfies Meta<typeof Plot>;

export default meta;

type Story = StoryObj<typeof meta>;

const curve = (fn: (x: number) => number) =>
  Array.from({ length: 121 }, (_, index) => {
    const x = -4 + (index / 120) * 8;
    return { x, y: fn(x) };
  });

export const Parabola: Story = {
  args: {
    xMin: -4,
    xMax: 4,
    yMin: -4,
    yMax: 12,
    xStep: 1,
    yStep: 2,
    label: "The parabola y equals x squared.",
    children: ({ toX, toY }) => {
      const path = curve((x) => x ** 2)
        .map(
          (point, index) =>
            `${index === 0 ? "M" : "L"}${toX(point.x)} ${toY(point.y)}`,
        )
        .join(" ");
      return (
        <>
          <path d={path} fill="none" stroke="#4589ff" strokeWidth={2.5} />
          <circle cx={toX(0)} cy={toY(0)} r={5} fill="#a56eff" />
        </>
      );
    },
  },
};
