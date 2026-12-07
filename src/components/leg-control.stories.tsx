import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { LEG_MAX, LEG_MIN, LEG_STEP } from "../lib/geometry.ts";
import { LegControl } from "./leg-control.tsx";

type ExampleProps = {
  leg: "a" | "b";
  value: number;
};

const Example = ({ leg, value: initialValue }: ExampleProps) => {
  const [value, setValue] = useState(initialValue);

  return (
    <div className="mx-auto w-full max-w-md">
      <LegControl
        leg={leg}
        value={value}
        min={LEG_MIN}
        max={LEG_MAX}
        step={LEG_STEP}
        onChange={setValue}
      />
    </div>
  );
};

const meta = {
  title: "Components/LegControl",
  component: LegControl,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A slider and a number field for one leg. Both use the same 0.1 to 100 range with steps of 0.1, and either one updates the other.",
      },
    },
  },
  argTypes: {
    leg: { control: "inline-radio", options: ["a", "b"] },
    value: {
      control: { type: "number", min: LEG_MIN, max: LEG_MAX, step: LEG_STEP },
    },
    min: { control: false },
    max: { control: false },
    step: { control: false },
    onChange: { control: false },
  },
  args: {
    leg: "a",
    value: 3,
    min: LEG_MIN,
    max: LEG_MAX,
    step: LEG_STEP,
    onChange: () => {},
  },
} satisfies Meta<typeof LegControl>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: ({ leg, value }) => <Example leg={leg} value={value} />,
};

export const Smallest: Story = {
  args: { value: 0.1 },
  render: ({ leg, value }) => <Example leg={leg} value={value} />,
};

export const Largest: Story = {
  args: { value: 100 },
  render: ({ leg, value }) => <Example leg={leg} value={value} />,
};

export const LegB: Story = {
  args: { leg: "b", value: 12.5 },
  render: ({ leg, value }) => <Example leg={leg} value={value} />,
};
