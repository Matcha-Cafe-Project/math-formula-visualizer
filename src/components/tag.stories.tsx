import type { Meta, StoryObj } from "@storybook/react-vite";

import { Tag } from "./tag.tsx";

const meta = {
  title: "Components/Tag",
  component: Tag,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A small label for a topic strand or a level. It sits at the bottom of a gallery card and above the title of a page.",
      },
    },
  },
} satisfies Meta<typeof Tag>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "Algebra" },
};

export const Group: Story = {
  args: { children: "Calculus" },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Tag>Calculus</Tag>
      <Tag>Grade 12</Tag>
      <Tag>University year 1</Tag>
    </div>
  ),
};
