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
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
