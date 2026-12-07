import type { Meta, StoryObj } from "@storybook/react-vite";

import { PresetsBar } from "./presets-bar.tsx";

const meta = {
  title: "Components/PresetsBar",
  component: PresetsBar,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Six preset triangles, from 0.3-0.4-0.5 to 60-80-100. The button for the current legs is filled in.",
      },
    },
  },
  decorators: [
    (Story) => (
      <div className="mx-auto w-full max-w-sm">
        <Story />
      </div>
    ),
  ],
  args: {
    a: 3,
    b: 4,
    onSelect: () => {},
  },
} satisfies Meta<typeof PresetsBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SmallScale: Story = {
  args: { a: 0.3, b: 0.4 },
};

export const LargeScale: Story = {
  args: { a: 60, b: 80 },
};

export const CustomValues: Story = {
  args: { a: 12.3, b: 45.6 },
};
