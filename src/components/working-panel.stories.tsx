import type { Meta, StoryObj } from "@storybook/react-vite";

import { WorkingPanel } from "./working-panel.tsx";

const meta = {
  title: "Components/WorkingPanel",
  component: WorkingPanel,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The live working panel. It lists both leg lengths, the hypotenuse, and the three square areas with two decimal places.",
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
  argTypes: {
    a: { control: { type: "number", min: 0.1, max: 100, step: 0.1 } },
    b: { control: { type: "number", min: 0.1, max: 100, step: 0.1 } },
  },
  args: { a: 3, b: 4 },
} satisfies Meta<typeof WorkingPanel>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SmallScale: Story = {
  args: { a: 0.3, b: 0.4 },
};

export const SmallWithLarge: Story = {
  args: { a: 0.1, b: 100 },
};

export const LargeSquare: Story = {
  args: { a: 100, b: 100 },
};
