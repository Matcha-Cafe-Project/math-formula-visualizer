import { Card } from "./card.tsx";
import { DIAGRAM_COLORS } from "../lib/colors.ts";
import { formatLength, formatNumber } from "../lib/geometry.ts";

type Props = {
  a: number;
  b: number;
};

export const WorkingPanel = ({ a, b }: Props) => {
  const c = Math.sqrt(a * a + b * b);
  const squareA = a * a;
  const squareB = b * b;
  const squareC = squareA + squareB;

  const areaA = formatNumber(squareA, 2);
  const areaB = formatNumber(squareB, 2);
  const areaC = formatNumber(squareC, 2);
  const lengthC = formatNumber(c, 2);

  const areas = [
    { key: "a" as const, label: "a²", value: areaA },
    { key: "b" as const, label: "b²", value: areaB },
    { key: "c" as const, label: "c²", value: areaC },
  ];

  return (
    <Card className="flex flex-col gap-5">
      <h3>Working</h3>

      <dl className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 font-mono text-sm">
        <dt className="text-muted-foreground">a</dt>
        <dd
          className="text-right tabular-nums"
          aria-label={`Leg a length ${formatLength(a)}`}
        >
          {formatLength(a)}
        </dd>
        <dt className="text-muted-foreground">b</dt>
        <dd
          className="text-right tabular-nums"
          aria-label={`Leg b length ${formatLength(b)}`}
        >
          {formatLength(b)}
        </dd>
        <dt className="text-muted-foreground">c = sqrt(a² + b²)</dt>
        <dd
          className="text-right tabular-nums"
          aria-label={`Hypotenuse c ${lengthC}`}
        >
          {lengthC}
        </dd>
      </dl>

      <p className="break-words font-mono text-xs text-muted-foreground">
        c = sqrt({areaA} + {areaB}) = {lengthC}
      </p>

      <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-3">
        {areas.map(({ key, label, value }) => (
          <div
            key={key}
            className="border-t-2 bg-[#161616] p-2"
            style={{ borderTopColor: DIAGRAM_COLORS[key] }}
          >
            <p className="font-mono text-xs text-muted-foreground">{label}</p>
            <p
              className="whitespace-nowrap font-mono text-sm tabular-nums"
              style={{ color: DIAGRAM_COLORS[key] }}
              aria-label={`${label} area ${value}`}
            >
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1 border-t border-border pt-4">
        <p className="text-xs text-muted-foreground">a² + b² = c²</p>
        <p
          className="break-words font-mono text-base tabular-nums"
          aria-label={`a squared plus b squared equals c squared. ${areaA} plus ${areaB} equals ${areaC}.`}
        >
          <span style={{ color: DIAGRAM_COLORS.a }}>{areaA}</span>
          <span className="text-muted-foreground"> + </span>
          <span style={{ color: DIAGRAM_COLORS.b }}>{areaB}</span>
          <span className="text-muted-foreground"> = </span>
          <span style={{ color: DIAGRAM_COLORS.c }}>{areaC}</span>
        </p>
      </div>
    </Card>
  );
};
