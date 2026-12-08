import type { Meta, StoryObj } from "@storybook/react-vite";

import { LessonPreview } from "./lesson-preview.tsx";

const meta = {
  title: "Components/LessonPreview",
  component: LessonPreview,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The small static drawing on a curriculum card. Each visualiser has its own preview in the same dark, blue and purple style.",
      },
    },
  },
} satisfies Meta<typeof LessonPreview>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { id: "quadratic-factoring" },
  decorators: [
    (Story) => (
      <div className="aspect-[16/10] w-64 bg-background p-2">
        <Story />
      </div>
    ),
  ],
};

export const Statistics: Story = {
  args: { id: "normal-distribution" },
  decorators: [
    (Story) => (
      <div className="aspect-[16/10] w-64 bg-background p-2">
        <Story />
      </div>
    ),
  ],
};
