import type { Meta, StoryObj } from "@storybook/react-vite";

import { LessonExplanation, MathBlock, MathInline } from "./math.tsx";

const meta = {
  title: "Components/Math",
  component: LessonExplanation,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Typeset maths with KaTeX, plus the shared explanation block used below every lesson visualiser.",
      },
    },
  },
  argTypes: { intro: { control: false }, example: { control: false } },
} satisfies Meta<typeof LessonExplanation>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Inline: Story = {
  args: { intro: "", example: null, formula: "", tryThis: [] },
  render: () => (
    <p className="text-sm text-muted-foreground">
      The identity <MathInline>a^2 + b^2 = c^2</MathInline> holds for every
      right triangle.
    </p>
  ),
};

export const Display: Story = {
  args: { intro: "", example: null, formula: "", tryThis: [] },
  render: () => (
    <MathBlock>{"x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"}</MathBlock>
  ),
};

export const FullExplanation: Story = {
  args: {
    intro:
      "A right triangle links its two shorter sides to the longest side. The relationship holds for every right triangle, whatever its size.",
    example: (
      <>
        <p>A triangle with legs 3 and 4 has 3 squared plus 4 squared equal to 25.</p>
        <p>The longest side is the square root of 25, which is 5.</p>
      </>
    ),
    formula: "a^2 + b^2 = c^2",
    tryThis: [
      "Set both legs to 3. The longest side becomes about 4.24.",
      "Double both legs to 6 and 8. The longest side doubles to 10.",
      "Make one leg very small. The longest side settles close to the other leg.",
    ],
  },
};
