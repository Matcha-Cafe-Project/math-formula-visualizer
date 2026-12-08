import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { StrandFilter } from "./strand-filter.tsx";
import type { Strand } from "../lib/curriculum.ts";

const meta = {
  title: "Components/StrandFilter",
  component: StrandFilter,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "A row of topic chips for the gallery. One chip can be active at a time, and the show all chip clears the filter.",
      },
    },
  },
} satisfies Meta<typeof StrandFilter>;

export default meta;

type Story = StoryObj<typeof meta>;

const FilterDemo = () => {
  const [active, setActive] = useState<Strand | null>(null);
  return <StrandFilter active={active} onChange={setActive} />;
};

export const Default: Story = {
  args: { active: null, onChange: () => undefined },
  render: () => <FilterDemo />,
};
