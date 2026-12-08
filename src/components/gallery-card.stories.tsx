import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { FORMULAS } from "../lib/formulas.ts";
import { GalleryCard } from "./gallery-card.tsx";

const meta = {
  title: "Components/GalleryCard",
  component: GalleryCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A link card for one formula. It shows the formula name, a short description and a static drawing of the visualizer.",
      },
    },
  },
  argTypes: {
    id: { control: "select", options: FORMULAS.map((formula) => formula.id) },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div className="max-w-sm">
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  args: { id: "pythagoras" },
} satisfies Meta<typeof GalleryCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Quadratic: Story = { args: { id: "quadratic" } };

export const AllFormulas: Story = {
  render: () => (
    <div className="grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {FORMULAS.map((formula) => (
        <GalleryCard key={formula.id} id={formula.id} />
      ))}
    </div>
  ),
};
