import type { Meta, StoryObj } from "@storybook/react-vite";

import { ResetButton } from "./reset-button.tsx";

const meta = {
  title: "Components/ResetButton",
  component: ResetButton,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A quiet button that restores every control on a lesson page to its starting value.",
      },
    },
  },
} satisfies Meta<typeof ResetButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { onClick: () => undefined },
};
