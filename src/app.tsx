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
import { DefiniteIntegral } from "./pages/lessons/definite-integral.tsx";
import { DerivativeTangent } from "./pages/lessons/derivative-tangent.tsx";
import { DotCrossProduct } from "./pages/lessons/dot-cross-product.tsx";
import { FunctionTransformations } from "./pages/lessons/function-transformations.tsx";
import { InverseFunctions } from "./pages/lessons/inverse-functions.tsx";
import { LimitsContinuity } from "./pages/lessons/limits-continuity.tsx";
import { LinearEquations } from "./pages/lessons/linear-equations.tsx";
import { MatrixTransformations } from "./pages/lessons/matrix-transformations.tsx";
import { MeanMedianDeviation } from "./pages/lessons/mean-median-deviation.tsx";
import { NormalDistribution } from "./pages/lessons/normal-distribution.tsx";
import { QuadraticFactoring } from "./pages/lessons/quadratic-factoring.tsx";
import { SimultaneousEquations } from "./pages/lessons/simultaneous-equations.tsx";
import { SineCosineRules } from "./pages/lessons/sine-cosine-rules.tsx";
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
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
