export type Point = { x: number; y: number };

export type Bounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  width: number;
  height: number;
};

export type TriangleGeometry = {
  a: number;
  b: number;
  c: number;
  A: Point;
  B: Point;
  C: Point;
  squareA: Point[];
  squareB: Point[];
  squareC: Point[];
  base: Bounds;
};

export const LEG_MIN = 0.1;
export const LEG_MAX = 100;
export const LEG_STEP = 0.1;

const roundTo = (value: number, digits: number) => {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};

export const snapLeg = (value: number) => {
  const snapped = Math.round(value / LEG_STEP) * LEG_STEP;
  return roundTo(snapped, 1);
};

export const clampLeg = (value: number) =>
  Math.min(LEG_MAX, Math.max(LEG_MIN, snapLeg(value)));

export const buildGeometry = (a: number, b: number): TriangleGeometry => {
  const c = Math.sqrt(a * a + b * b);

  const A = { x: 0, y: 0 };
  const B = { x: a, y: 0 };
  const C = { x: 0, y: -b };

  const squareA = [A, B, { x: a, y: a }, { x: 0, y: a }];
  const squareB = [A, C, { x: -b, y: -b }, { x: -b, y: 0 }];

  const E = { x: b, y: -(a + b) };
  const D = { x: a + b, y: -a };
  const squareC = [B, C, E, D];

  return {
    a,
    b,
    c,
    A,
    B,
    C,
    squareA,
    squareB,
    squareC,
    base: {
      minX: -b,
      maxX: a + b,
      minY: -(a + b),
      maxY: a,
      width: a + 2 * b,
      height: 2 * a + b,
    },
  };
};

export const toPoints = (points: Point[]) =>
  points.map((point) => `${point.x},${point.y}`).join(" ");

export const formatNumber = (value: number, fractionDigits = 2) => {
  const rounded = roundTo(value, fractionDigits);
  const safe = Object.is(rounded, -0) ? 0 : rounded;
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(safe);
};

export const formatLength = (value: number) => formatNumber(value, 1);
