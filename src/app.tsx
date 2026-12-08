import { Route, Routes } from "react-router";

import { Layout } from "./components/layout.tsx";
import { Circle } from "./pages/circle.tsx";
import { Distance } from "./pages/distance.tsx";
import { Gallery } from "./pages/gallery.tsx";
import { Line } from "./pages/line.tsx";
import { NotFound } from "./pages/not-found.tsx";
import { Pythagoras } from "./pages/pythagoras.tsx";
import { Quadratic } from "./pages/quadratic.tsx";
import { Trig } from "./pages/trig.tsx";
import { ArcLengthSector } from "./pages/lessons/arc-length-sector.tsx";
import { AreaBetweenCurves } from "./pages/lessons/area-between-curves.tsx";
import { ArithmeticSequences } from "./pages/lessons/arithmetic-sequences.tsx";
import { BinomialDistribution } from "./pages/lessons/binomial-distribution.tsx";
import { CalculusRules } from "./pages/lessons/calculus-rules.tsx";
import { CentralLimitTheorem } from "./pages/lessons/central-limit-theorem.tsx";
import { ComplexPlane } from "./pages/lessons/complex-plane.tsx";
import { ComplexPolar } from "./pages/lessons/complex-polar.tsx";
import { ContinuousDistributions } from "./pages/lessons/continuous-distributions.tsx";
import { DefiniteIntegral } from "./pages/lessons/definite-integral.tsx";
import { DerivativeTangent } from "./pages/lessons/derivative-tangent.tsx";
import { DeterminantsInverses } from "./pages/lessons/determinants-inverses.tsx";
import { DotCrossProduct } from "./pages/lessons/dot-cross-product.tsx";
import { DoubleIntegrals } from "./pages/lessons/double-integrals.tsx";
import { Eigenvalues } from "./pages/lessons/eigenvalues.tsx";
import { ExponentialGrowthDecay } from "./pages/lessons/exponential-growth-decay.tsx";
import { FirstOrderOde } from "./pages/lessons/first-order-ode.tsx";
import { FunctionTransformations } from "./pages/lessons/function-transformations.tsx";
import { GeometricSequences } from "./pages/lessons/geometric-sequences.tsx";
import { GradientDirectional } from "./pages/lessons/gradient-directional.tsx";
import { GraphShortestPath } from "./pages/lessons/graph-shortest-path.tsx";
import { IndexLaws } from "./pages/lessons/index-laws.tsx";
import { IntegrationByParts } from "./pages/lessons/integration-by-parts.tsx";
import { IntegrationSubstitution } from "./pages/lessons/integration-substitution.tsx";
import { InverseFunctions } from "./pages/lessons/inverse-functions.tsx";
import { LagrangeMultipliers } from "./pages/lessons/lagrange-multipliers.tsx";
import { LaplaceTransform } from "./pages/lessons/laplace-transform.tsx";
import { LimitsContinuity } from "./pages/lessons/limits-continuity.tsx";
import { LinearEquations } from "./pages/lessons/linear-equations.tsx";
import { LogarithmLaws } from "./pages/lessons/logarithm-laws.tsx";
import { MatrixDiagonalisation } from "./pages/lessons/matrix-diagonalisation.tsx";
import { MatrixTransformations } from "./pages/lessons/matrix-transformations.tsx";
import { MeanMedianDeviation } from "./pages/lessons/mean-median-deviation.tsx";
import { NormalDistribution } from "./pages/lessons/normal-distribution.tsx";
import { Optimisation } from "./pages/lessons/optimisation.tsx";
import { PartialDerivatives } from "./pages/lessons/partial-derivatives.tsx";
import { ProbabilityBasics } from "./pages/lessons/probability-basics.tsx";
import { QuadraticFactoring } from "./pages/lessons/quadratic-factoring.tsx";
import { QuadraticFormula } from "./pages/lessons/quadratic-formula.tsx";
import { RightTriangleTrig } from "./pages/lessons/right-triangle-trig.tsx";
import { SecondOrderOde } from "./pages/lessons/second-order-ode.tsx";
import { SeriesPartialSums } from "./pages/lessons/series-partial-sums.tsx";
import { SimultaneousEquations } from "./pages/lessons/simultaneous-equations.tsx";
import { SineCosineRules } from "./pages/lessons/sine-cosine-rules.tsx";
import { StraightLineGraphs } from "./pages/lessons/straight-line-graphs.tsx";
import { TaylorSeries } from "./pages/lessons/taylor-series.tsx";
import { TrigGraphs } from "./pages/lessons/trig-graphs.tsx";
import { TrigIdentities } from "./pages/lessons/trig-identities.tsx";
import { UnitCircleRadians } from "./pages/lessons/unit-circle-radians.tsx";
import { Vectors2D3D } from "./pages/lessons/vectors-2d-3d.tsx";
import { VolumeSurfaceArea } from "./pages/lessons/volume-surface-area.tsx";

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Gallery />} />
      <Route path="pythagoras" element={<Pythagoras />} />
      <Route path="quadratic" element={<Quadratic />} />
      <Route path="circle" element={<Circle />} />
      <Route path="distance" element={<Distance />} />
      <Route path="sine-cosine" element={<Trig />} />
      <Route path="straight-line" element={<Line />} />
      <Route path="linear-equations" element={<LinearEquations />} />
      <Route path="volume-surface-area" element={<VolumeSurfaceArea />} />
      <Route path="arc-length-sector" element={<ArcLengthSector />} />
      <Route path="quadratic-factoring" element={<QuadraticFactoring />} />
      <Route path="simultaneous-equations" element={<SimultaneousEquations />} />
      <Route path="function-transformations" element={<FunctionTransformations />} />
      <Route path="unit-circle-radians" element={<UnitCircleRadians />} />
      <Route path="inverse-functions" element={<InverseFunctions />} />
      <Route path="sine-cosine-rules" element={<SineCosineRules />} />
      <Route path="trig-identities" element={<TrigIdentities />} />
      <Route path="limits-continuity" element={<LimitsContinuity />} />
      <Route path="derivative-tangent" element={<DerivativeTangent />} />
      <Route path="mean-median-deviation" element={<MeanMedianDeviation />} />
      <Route path="definite-integral" element={<DefiniteIntegral />} />
      <Route path="vectors-2d-3d" element={<Vectors2D3D />} />
      <Route path="dot-cross-product" element={<DotCrossProduct />} />
      <Route path="normal-distribution" element={<NormalDistribution />} />
      <Route path="matrix-transformations" element={<MatrixTransformations />} />
      <Route path="straight-line-graphs" element={<StraightLineGraphs />} />
      <Route path="right-triangle-trig" element={<RightTriangleTrig />} />
      <Route path="probability-basics" element={<ProbabilityBasics />} />
      <Route path="arithmetic-sequences" element={<ArithmeticSequences />} />
      <Route path="index-laws" element={<IndexLaws />} />
      <Route path="quadratic-formula" element={<QuadraticFormula />} />
      <Route path="exponential-growth-decay" element={<ExponentialGrowthDecay />} />
      <Route path="logarithm-laws" element={<LogarithmLaws />} />
      <Route path="geometric-sequences" element={<GeometricSequences />} />
      <Route path="trig-graphs" element={<TrigGraphs />} />
      <Route path="calculus-rules" element={<CalculusRules />} />
      <Route path="optimisation" element={<Optimisation />} />
      <Route path="integration-substitution" element={<IntegrationSubstitution />} />
      <Route path="binomial-distribution" element={<BinomialDistribution />} />
      <Route path="complex-plane" element={<ComplexPlane />} />
      <Route path="area-between-curves" element={<AreaBetweenCurves />} />
      <Route path="series-partial-sums" element={<SeriesPartialSums />} />
      <Route path="complex-polar" element={<ComplexPolar />} />
      <Route path="determinants-inverses" element={<DeterminantsInverses />} />
      <Route path="partial-derivatives" element={<PartialDerivatives />} />
      <Route path="taylor-series" element={<TaylorSeries />} />
      <Route path="integration-by-parts" element={<IntegrationByParts />} />
      <Route path="first-order-ode" element={<FirstOrderOde />} />
      <Route path="gradient-directional" element={<GradientDirectional />} />
      <Route path="eigenvalues" element={<Eigenvalues />} />
      <Route path="continuous-distributions" element={<ContinuousDistributions />} />
      <Route path="second-order-ode" element={<SecondOrderOde />} />
      <Route path="double-integrals" element={<DoubleIntegrals />} />
      <Route path="matrix-diagonalisation" element={<MatrixDiagonalisation />} />
      <Route path="central-limit-theorem" element={<CentralLimitTheorem />} />
      <Route path="graph-shortest-path" element={<GraphShortestPath />} />
      <Route path="laplace-transform" element={<LaplaceTransform />} />
      <Route path="lagrange-multipliers" element={<LagrangeMultipliers />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
