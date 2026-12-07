import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { LEG_MAX, LEG_MIN, LEG_STEP } from "../lib/geometry.ts";
import { TriangleDiagram } from "./triangle-diagram.tsx";

type ExampleProps = { a: number; b: number };

const Example = ({ a: initialA, b: initialB }: ExampleProps) => {
  const [a, setA] = useState(initialA);
  const [b, setB] = useState(initialB);

  return (
    <div className="mx-auto aspect-square w-full max-w-[520px]">
      <TriangleDiagram
        a={a}
        b={b}
        onChangeA={setA}
        onChangeB={setB}
      />
    </div>
  );
};

const meta = {
  title: "Components/TriangleDiagram",
  component: TriangleDiagram,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "The right triangle, the square on each leg, the square on the hypotenuse, and a legend with the three areas. Drag either round handle to change a leg.",
      },
    },
  },
  argTypes: {
    a: {
      control: { type: "number", min: LEG_MIN, max: LEG_MAX, step: LEG_STEP },
    },
    b: {
      control: { type: "number", min: LEG_MIN, max: LEG_MAX, step: LEG_STEP },
    },
    onChangeA: { control: false },
    onChangeB: { control: false },
  },
  args: {
    a: 3,
    b: 4,
    onChangeA: () => {},
    onChangeB: () => {},
  },
} satisfies Meta<typeof TriangleDiagram>;

export default meta;

type Story = StoryObj<typeof meta>;

const render = ({ a, b }: ExampleProps) => <Example a={a} b={b} />;

export const Default: Story = { render: (args) => render(args) };

export const SmallAndWide: Story = {
  args: { a: 0.1, b: 100 },
  render: (args) => render(args),
};

export const LargeAndSquare: Story = {
  args: { a: 100, b: 100 },
  render: (args) => render(args),
};

export const TallAndNarrow: Story = {
  args: { a: 100, b: 0.1 },
  render: (args) => render(args),
};
