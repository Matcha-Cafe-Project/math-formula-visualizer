export type Point = { x: number; y: number };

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
  viewBox: { x: number; y: number; width: number; height: number };
};

const MIN_PAD = 0.7;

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

  const pad = Math.max(MIN_PAD, 0.05 * (a + b));
  const width = a + 2 * b + 2 * pad;
  const height = 2 * a + b + 2 * pad;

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
    viewBox: {
      x: -b - pad,
      y: -(a + b) - pad,
      width,
      height,
    },
  };
};

export const toPoints = (points: Point[]) =>
  points.map((point) => `${point.x},${point.y}`).join(" ");

export const formatNumber = (value: number, maximumFractionDigits = 2) => {
  const rounded = Math.round(value * 1000) / 1000;
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits,
  }).format(rounded);
};

export const formatLength = (value: number) => formatNumber(value, 1);
