export type Level = "grade-10" | "grade-11" | "grade-12" | "uni-1" | "uni-2";

export type Strand =
  | "algebra"
  | "functions"
  | "trigonometry"
  | "geometry"
  | "calculus"
  | "statistics"
  | "matrices";

export const LEVELS: { id: Level; label: string; intro: string }[] = [
  {
    id: "grade-10",
    label: "Grade 10",
    intro: "Linear algebra, measurement and the geometry that later work builds on.",
  },
  {
    id: "grade-11",
    label: "Grade 11",
    intro: "Quadratics, functions, coordinate geometry, trigonometry and first statistics.",
  },
  {
    id: "grade-12",
    label: "Grade 12",
    intro: "Calculus, advanced trigonometry, inverse functions and probability models.",
  },
  {
    id: "uni-1",
    label: "University year 1",
    intro: "Limits, derivatives, vectors, matrices and the normal distribution.",
  },
  {
    id: "uni-2",
    label: "University year 2",
    intro: "Definite integration, matrix transformations and multivariable ideas.",
  },
];

export const STRANDS: { id: Strand; label: string }[] = [
  { id: "algebra", label: "Algebra" },
  { id: "functions", label: "Functions" },
  { id: "trigonometry", label: "Trigonometry" },
  { id: "geometry", label: "Geometry" },
  { id: "calculus", label: "Calculus" },
  { id: "statistics", label: "Statistics and probability" },
  { id: "matrices", label: "Matrices and vectors" },
];

export type Lesson = {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: Level;
  levels: Level[];
  strand: Strand;
};

export const LESSONS: Lesson[] = [
  {
    id: "linear-equations",
    slug: "linear-equations",
    title: "Rearranging and solving linear equations",
    description: "Balance both sides and isolate x one step at a time.",
    level: "grade-10",
    levels: ["grade-10"],
    strand: "algebra",
  },
  {
    id: "volume-surface-area",
    slug: "volume-surface-area",
    title: "Volume and surface area of solids",
    description: "Change a box's length, width and height and compare volume with outside area.",
    level: "grade-10",
    levels: ["grade-10"],
    strand: "geometry",
  },
  {
    id: "arc-length-sector",
    slug: "arc-length-sector",
    title: "Arc length and sector area",
    description: "Turn an angle and a radius into a slice of a circle.",
    level: "grade-10",
    levels: ["grade-10", "grade-11"],
    strand: "geometry",
  },
  {
    id: "quadratic-factoring",
    slug: "quadratic-factoring",
    title: "Factoring and expanding quadratics",
    description: "Move between factored and expanded forms and see the roots.",
    level: "grade-11",
    levels: ["grade-10", "grade-11"],
    strand: "algebra",
  },
  {
    id: "simultaneous-equations",
    slug: "simultaneous-equations",
    title: "Simultaneous equations",
    description: "Where two lines meet is the pair of values that solves both.",
    level: "grade-11",
    levels: ["grade-11"],
    strand: "algebra",
  },
  {
    id: "function-transformations",
    slug: "function-transformations",
    title: "Function transformations",
    description: "Shift, stretch and flip a curve and track its equation.",
    level: "grade-11",
    levels: ["grade-11"],
    strand: "functions",
  },
  {
    id: "unit-circle-radians",
    slug: "unit-circle-radians",
    title: "Unit circle and radians",
    description: "Read sine, cosine and tangent from a point on the unit circle.",
    level: "grade-11",
    levels: ["grade-11", "grade-12"],
    strand: "trigonometry",
  },
  {
    id: "inverse-functions",
    slug: "inverse-functions",
    title: "Inverse functions",
    description: "Reflect a curve in y = x and swap its inputs and outputs.",
    level: "grade-12",
    levels: ["grade-11", "grade-12"],
    strand: "functions",
  },
  {
    id: "sine-cosine-rules",
    slug: "sine-cosine-rules",
    title: "Sine and cosine rules",
    description: "Solve any triangle from sides and angles that are not right angles.",
    level: "grade-12",
    levels: ["grade-12"],
    strand: "trigonometry",
  },
  {
    id: "trig-identities",
    slug: "trig-identities",
    title: "Trig identities",
    description: "Check the Pythagorean identity and the double angle formulas live.",
    level: "grade-12",
    levels: ["grade-12"],
    strand: "trigonometry",
  },
  {
    id: "limits-continuity",
    slug: "limits-continuity",
    title: "Limits and continuity",
    description: "Approach a point from both sides and see where a function heads.",
    level: "grade-12",
    levels: ["grade-12", "uni-1"],
    strand: "calculus",
  },
  {
    id: "derivative-tangent",
    slug: "derivative-tangent",
    title: "Derivative at a point and tangent line",
    description: "Zoom in on a curve until the tangent shows its slope.",
    level: "grade-12",
    levels: ["grade-12", "uni-1"],
    strand: "calculus",
  },
  {
    id: "mean-median-deviation",
    slug: "mean-median-deviation",
    title: "Mean, median and standard deviation",
    description: "Change the data set and watch the centre and spread move.",
    level: "grade-11",
    levels: ["grade-11", "grade-12"],
    strand: "statistics",
  },
  {
    id: "definite-integral",
    slug: "definite-integral",
    title: "Definite integral and area under a curve",
    description: "Add up thin strips to measure the area under a curve.",
    level: "uni-2",
    levels: ["uni-1", "uni-2"],
    strand: "calculus",
  },
  {
    id: "vectors-2d-3d",
    slug: "vectors-2d-3d",
    title: "Vectors in 2D and 3D",
    description: "Build a vector and read its length, direction and components.",
    level: "uni-1",
    levels: ["uni-1"],
    strand: "matrices",
  },
  {
    id: "dot-cross-product",
    slug: "dot-cross-product",
    title: "Dot and cross product",
    description: "Measure the angle between vectors and the area they span.",
    level: "uni-1",
    levels: ["uni-1"],
    strand: "matrices",
  },
  {
    id: "normal-distribution",
    slug: "normal-distribution",
    title: "Normal distribution and z-scores",
    description: "Move the mean and spread and read the area beyond a z-score.",
    level: "uni-1",
    levels: ["uni-1"],
    strand: "statistics",
  },
  {
    id: "matrix-transformations",
    slug: "matrix-transformations",
    title: "Matrix multiplication and transformations",
    description: "Apply a matrix to a shape and watch the plane change.",
    level: "uni-2",
    levels: ["uni-1", "uni-2"],
    strand: "matrices",
  },
];

export const lessonById = (id: string) =>
  LESSONS.find((lesson) => lesson.id === id);

export const lessonHref = (lesson: Lesson) => `/${lesson.slug}`;

export const levelLabel = (level: Level) =>
  LEVELS.find((entry) => entry.id === level)?.label ?? level;

export const strandLabel = (strand: Strand) =>
  STRANDS.find((entry) => entry.id === strand)?.label ?? strand;

export const lessonsByLevel = (level: Level) =>
  LESSONS.filter((lesson) => lesson.level === level);
