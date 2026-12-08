import type { Meta, StoryObj } from "@storybook/react-vite";

import { CurveLesson } from "./curve-lesson.tsx";

const meta = {
  title: "Components/CurveLesson",
  component: CurveLesson,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A full lesson page built from one or two curves, optional shading, points and segments. It gives a slider and number field for each parameter and recomputes the drawing, the working and the explanation as they change.",
      },
    },
  },
} satisfies Meta<typeof CurveLesson>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Parabola: Story = {
  args: {
    title: "Example curve lesson",
    intro: "Change the stretch and the whole page updates together.",
    level: "grade-11",
    strand: "functions",
    params: [
      { key: "a", label: "Stretch a", min: -2, max: 2, step: 0.1, initial: 1 },
    ],
    build: ({ a }) => ({
      xMin: -4,
      xMax: 4,
      curves: [{ fn: (x) => a * x * x }],
      markers: [{ x: 0, y: 0 }],
      plotTitle: "The curve y = a x²",
      caption: "Blue is the curve and purple marks the vertex.",
      plotLabel: `The parabola y equals ${a} x squared.`,
      rows: [
        { label: "Stretch a", value: a.toFixed(1) },
        { label: "Value at 2", value: (a * 4).toFixed(2) },
      ],
      steps: <p className="break-words">y = {a.toFixed(1)} x²</p>,
    }),
    explanation: (
      <p className="text-sm leading-5 text-muted-foreground">
        A short plain-language note on what the curve means.
      </p>
    ),
  },
};
