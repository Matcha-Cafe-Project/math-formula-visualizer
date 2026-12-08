export const FORMULAS = [
  {
    id: "pythagoras",
    slug: "pythagoras",
    name: "Pythagorean theorem",
    description: "Show that the squares on the legs add up to the square on the hypotenuse.",
  },
  {
    id: "quadratic",
    slug: "quadratic",
    name: "Quadratic formula",
    description: "Plot a parabola and find its roots, discriminant and vertex.",
  },
  {
    id: "circle",
    slug: "circle",
    name: "Circle area",
    description: "Change the radius and compare the area with the circumference.",
  },
  {
    id: "distance",
    slug: "distance",
    name: "Distance formula",
    description: "Drag two points and measure the line, the legs and the midpoint.",
  },
  {
    id: "trig",
    slug: "sine-cosine",
    name: "Sine and cosine",
    description: "Change amplitude, frequency and phase, and watch the unit circle turn.",
  },
  {
    id: "line",
    slug: "straight-line",
    name: "Straight line equation",
    description: "Change the slope and intercept and read the equation two ways.",
  },
] as const;

export type FormulaId = (typeof FORMULAS)[number]["id"];

export const formulaById = (id: FormulaId) =>
  FORMULAS.find((formula) => formula.id === id)!;

export const formulaHref = (id: FormulaId) => `/${formulaById(id).slug}`;
