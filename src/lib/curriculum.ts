export type Level =
  | "grade-10"
  | "grade-11"
  | "grade-12"
  | "uni-1"
  | "uni-2"
  | "uni-3"
  | "uni-4";

export type Strand =
  | "algebra"
  | "functions"
  | "trigonometry"
  | "geometry"
  | "calculus"
  | "statistics"
  | "matrices"
  | "sequences"
  | "complex"
  | "logarithms"
  | "differential-equations"
  | "multivariable"
  | "linear-algebra"
  | "discrete";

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
  {
    id: "uni-3",
    label: "University year 3",
    intro: "Differential equations, double integrals, diagonalisation and sampling.",
  },
  {
    id: "uni-4",
    label: "University year 4",
    intro: "Transforms, constrained optimisation and applied linear algebra.",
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
  { id: "sequences", label: "Sequences and series" },
  { id: "complex", label: "Complex numbers" },
  { id: "logarithms", label: "Logarithms and exponentials" },
  { id: "differential-equations", label: "Differential equations" },
  { id: "multivariable", label: "Multivariable calculus" },
  { id: "linear-algebra", label: "Linear algebra" },
  { id: "discrete", label: "Discrete maths" },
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
  {
    id: "straight-line-graphs",
    slug: "straight-line-graphs",
    title: "Gradient and straight-line graphs",
    description: "Change the gradient and intercept and read the line and its equation.",
    level: "grade-10",
    levels: ["grade-10", "grade-11"],
    strand: "algebra",
  },
  {
    id: "right-triangle-trig",
    slug: "right-triangle-trig",
    title: "Right-triangle trigonometry",
    description: "Use sine, cosine and tangent to link an angle with two sides.",
    level: "grade-10",
    levels: ["grade-10", "grade-11"],
    strand: "trigonometry",
  },
  {
    id: "probability-basics",
    slug: "probability-basics",
    title: "Probability and relative frequency",
    description: "Compare expected counts with observed counts for a chance event.",
    level: "grade-10",
    levels: ["grade-10", "grade-11"],
    strand: "statistics",
  },
  {
    id: "arithmetic-sequences",
    slug: "arithmetic-sequences",
    title: "Arithmetic sequences",
    description: "Add a fixed difference each term and read the nth term and sum.",
    level: "grade-10",
    levels: ["grade-10", "grade-11"],
    strand: "sequences",
  },
  {
    id: "index-laws",
    slug: "index-laws",
    title: "Index laws",
    description: "Multiply and divide powers of the same base and see the exponents add.",
    level: "grade-10",
    levels: ["grade-10", "grade-11"],
    strand: "algebra",
  },
  {
    id: "quadratic-formula",
    slug: "quadratic-formula",
    title: "Quadratic formula and discriminant",
    description: "Change the coefficients and watch the roots move across the parabola.",
    level: "grade-11",
    levels: ["grade-10", "grade-11"],
    strand: "algebra",
  },
  {
    id: "exponential-growth-decay",
    slug: "exponential-growth-decay",
    title: "Exponential growth and decay",
    description: "Set a starting amount and a rate and watch the curve rise or fall.",
    level: "grade-11",
    levels: ["grade-11", "grade-12"],
    strand: "logarithms",
  },
  {
    id: "logarithm-laws",
    slug: "logarithm-laws",
    title: "Logarithm laws",
    description: "See a product become a sum and a power become a multiplier.",
    level: "grade-11",
    levels: ["grade-11", "grade-12"],
    strand: "logarithms",
  },
  {
    id: "geometric-sequences",
    slug: "geometric-sequences",
    title: "Geometric sequences and series",
    description: "Multiply by a fixed ratio each term and watch the partial sum settle.",
    level: "grade-11",
    levels: ["grade-11", "grade-12"],
    strand: "sequences",
  },
  {
    id: "trig-graphs",
    slug: "trig-graphs",
    title: "Amplitude, period and phase",
    description: "Stretch and shift a sine wave and track its equation.",
    level: "grade-11",
    levels: ["grade-11", "grade-12"],
    strand: "trigonometry",
  },
  {
    id: "calculus-rules",
    slug: "calculus-rules",
    title: "Product, quotient and chain rules",
    description: "Differentiate a product or composite and compare both curves.",
    level: "grade-12",
    levels: ["grade-12", "uni-1"],
    strand: "calculus",
  },
  {
    id: "optimisation",
    slug: "optimisation",
    title: "Optimisation with derivatives",
    description: "Find the highest and lowest points and read the critical values.",
    level: "grade-12",
    levels: ["grade-12", "uni-1"],
    strand: "calculus",
  },
  {
    id: "integration-substitution",
    slug: "integration-substitution",
    title: "Integration by substitution",
    description: "Reshape an integrand and see the shaded area stay the same.",
    level: "grade-12",
    levels: ["grade-12", "uni-1"],
    strand: "calculus",
  },
  {
    id: "binomial-distribution",
    slug: "binomial-distribution",
    title: "Binomial distribution",
    description: "Set the trials and the success chance and read the probability bars.",
    level: "grade-12",
    levels: ["grade-12", "uni-1"],
    strand: "statistics",
  },
  {
    id: "complex-plane",
    slug: "complex-plane",
    title: "Complex numbers on the plane",
    description: "Move a complex number and read its modulus and argument.",
    level: "grade-12",
    levels: ["grade-12", "uni-1"],
    strand: "complex",
  },
  {
    id: "area-between-curves",
    slug: "area-between-curves",
    title: "Area between two curves",
    description: "Shade the gap between two curves and integrate the difference.",
    level: "grade-12",
    levels: ["grade-11", "grade-12"],
    strand: "calculus",
  },
  {
    id: "series-partial-sums",
    slug: "series-partial-sums",
    title: "Series and partial sums",
    description: "Add terms one at a time and watch a sum converge or diverge.",
    level: "uni-1",
    levels: ["grade-12", "uni-1"],
    strand: "sequences",
  },
  {
    id: "complex-polar",
    slug: "complex-polar",
    title: "Polar form and complex multiplication",
    description: "Multiply complex numbers by adding angles and multiplying lengths.",
    level: "uni-1",
    levels: ["uni-1"],
    strand: "complex",
  },
  {
    id: "determinants-inverses",
    slug: "determinants-inverses",
    title: "Determinants and inverses",
    description: "Change a 2 by 2 matrix and watch its area scale and inverse.",
    level: "uni-1",
    levels: ["uni-1", "uni-2"],
    strand: "linear-algebra",
  },
  {
    id: "partial-derivatives",
    slug: "partial-derivatives",
    title: "Partial derivatives",
    description: "Slice a surface along each axis and read the two slopes.",
    level: "uni-1",
    levels: ["uni-1", "uni-2"],
    strand: "multivariable",
  },
  {
    id: "taylor-series",
    slug: "taylor-series",
    title: "Taylor series approximation",
    description: "Add polynomial terms and watch the approximation hug a curve.",
    level: "uni-1",
    levels: ["uni-1", "uni-2"],
    strand: "sequences",
  },
  {
    id: "integration-by-parts",
    slug: "integration-by-parts",
    title: "Integration by parts",
    description: "Turn a product integral into a simpler one and compare the results.",
    level: "uni-2",
    levels: ["uni-2"],
    strand: "calculus",
  },
  {
    id: "first-order-ode",
    slug: "first-order-ode",
    title: "First-order differential equations",
    description: "Set a growth rate and starting value and trace the solution curve.",
    level: "uni-2",
    levels: ["uni-2", "uni-3"],
    strand: "differential-equations",
  },
  {
    id: "gradient-directional",
    slug: "gradient-directional",
    title: "Gradient and directional derivative",
    description: "Point the gradient uphill and read the slope in any direction.",
    level: "uni-2",
    levels: ["uni-2", "uni-3"],
    strand: "multivariable",
  },
  {
    id: "eigenvalues",
    slug: "eigenvalues",
    title: "Eigenvalues and eigenvectors",
    description: "Find the directions a matrix stretches without turning them.",
    level: "uni-2",
    levels: ["uni-2", "uni-3"],
    strand: "linear-algebra",
  },
  {
    id: "continuous-distributions",
    slug: "continuous-distributions",
    title: "Continuous probability densities",
    description: "Change an exponential density and read the area past a value.",
    level: "uni-2",
    levels: ["uni-2", "uni-3"],
    strand: "statistics",
  },
  {
    id: "second-order-ode",
    slug: "second-order-ode",
    title: "Second-order differential equations",
    description: "Set the damping and stiffness and watch the solution ring or settle.",
    level: "uni-3",
    levels: ["uni-3", "uni-4"],
    strand: "differential-equations",
  },
  {
    id: "double-integrals",
    slug: "double-integrals",
    title: "Double integrals over a region",
    description: "Sum a surface over a rectangle and read the volume underneath.",
    level: "uni-3",
    levels: ["uni-3", "uni-4"],
    strand: "multivariable",
  },
  {
    id: "matrix-diagonalisation",
    slug: "matrix-diagonalisation",
    title: "Matrix diagonalisation",
    description: "Write a matrix as a stretch along its own eigenvectors.",
    level: "uni-3",
    levels: ["uni-3", "uni-4"],
    strand: "linear-algebra",
  },
  {
    id: "central-limit-theorem",
    slug: "central-limit-theorem",
    title: "Central limit theorem",
    description: "Average more samples and watch the histogram turn into a bell.",
    level: "uni-3",
    levels: ["uni-3", "uni-4"],
    strand: "statistics",
  },
  {
    id: "graph-shortest-path",
    slug: "graph-shortest-path",
    title: "Graphs and shortest paths",
    description: "Change edge weights and find the cheapest route between nodes.",
    level: "uni-3",
    levels: ["uni-3", "uni-4"],
    strand: "discrete",
  },
  {
    id: "laplace-transform",
    slug: "laplace-transform",
    title: "Laplace transforms",
    description: "Turn a decaying signal into a function of a new variable.",
    level: "uni-4",
    levels: ["uni-4"],
    strand: "differential-equations",
  },
  {
    id: "lagrange-multipliers",
    slug: "lagrange-multipliers",
    title: "Lagrange multipliers",
    description: "Find the best point on a constraint by matching two gradients.",
    level: "uni-4",
    levels: ["uni-4"],
    strand: "multivariable",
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
