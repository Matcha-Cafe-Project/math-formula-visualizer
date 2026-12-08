import type { Meta, StoryObj } from "@storybook/react-vite";
import { MemoryRouter } from "react-router";

import { LessonCard } from "./lesson-card.tsx";
import { LESSONS } from "../lib/curriculum.ts";

const meta = {
  title: "Components/LessonCard",
  component: LessonCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A gallery tile for one curriculum visualiser. It shows a preview drawing, the title, a short description and tags for the topic and levels.",
      },
    },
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
} satisfies Meta<typeof LessonCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const LinearEquations: Story = {
  args: { lesson: LESSONS[0] },
};

export const Calculus: Story = {
  args: {
    lesson: LESSONS.find((lesson) => lesson.id === "derivative-tangent") ?? LESSONS[0],
  },
};
