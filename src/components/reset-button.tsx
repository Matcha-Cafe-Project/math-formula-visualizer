import { Button } from "@ui-sdk/react/button";
import { RotateCcwIcon } from "lucide-react";

type Props = {
  onClick: () => void;
  label?: string;
};

export const ResetButton = ({ onClick, label = "Reset all values" }: Props) => (
  <Button
    type="button"
    data-variant="ghost"
    className="self-start justify-start"
    onClick={onClick}
  >
    <RotateCcwIcon aria-hidden="true" className="size-4" />
    {label}
  </Button>
);
