import type { Meta, StoryObj } from "@storybook/react-vite";

import { LessonPage } from "./lesson-page.tsx";

const meta = {
  title: "Components/LessonPage",
  component: LessonPage,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "The shared frame for a curriculum visualiser page. It puts the drawing beside the working, the controls and a short explanation, with the level and topic tagged above the title.",
      },
    },
  },
} satisfies Meta<typeof LessonPage>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Example visualiser",
    intro: "Change a value and watch the drawing and the working update together.",
    level: "grade-11",
    strand: "functions",
    plot: (
      <div className="flex aspect-[16/10] items-center justify-center bg-layer text-sm text-muted-foreground">
        Visualiser drawing
      </div>
    ),
    working: <p className="font-mono text-sm">y = 2x + 1</p>,
    controls: <p className="text-sm text-muted-foreground">Sliders go here.</p>,
    explanation: (
      <p className="text-sm leading-5 text-muted-foreground">
        A short plain-language note on what the formula means and where it is
        used.
      </p>
    ),
  },
};
