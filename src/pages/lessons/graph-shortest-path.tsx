import { CurveLesson } from "../../components/curve-lesson.tsx";
import { LessonExplanation } from "../../components/math.tsx";
import { DIAGRAM_COLORS } from "../../lib/colors.ts";
import { formatNumber } from "../../lib/geometry.ts";

type Edge = { from: string; to: string; weight: number; key: string };

const nodes: { id: string; x: number; y: number }[] = [
  { id: "A", x: 18, y: 82 },
  { id: "B", x: 58, y: 22 },
  { id: "C", x: 58, y: 82 },
  { id: "D", x: 112, y: 22 },
  { id: "E", x: 146, y: 82 },
];

const shortestPath = (start: string, end: string, edges: Edge[]) => {
  const distance: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const unvisited = new Set(nodes.map((node) => node.id));
  for (const node of nodes) {
    distance[node.id] = Number.POSITIVE_INFINITY;
    previous[node.id] = null;
  }
  distance[start] = 0;

  while (unvisited.size > 0) {
    let current: string | null = null;
    let best = Number.POSITIVE_INFINITY;
    for (const id of unvisited) {
      if (distance[id] < best) {
        best = distance[id];
        current = id;
      }
    }
    if (current === null) break;
    unvisited.delete(current);
    if (current === end) break;
    for (const edge of edges) {
      const next = edge.from === current ? edge.to : edge.to === current ? edge.from : null;
      if (next === null || !unvisited.has(next)) continue;
      const candidate = distance[current] + edge.weight;
      if (candidate < distance[next]) {
        distance[next] = candidate;
        previous[next] = current;
      }
    }
  }

  const path: string[] = [];
  let step: string | null = end;
  while (step !== null) {
    path.unshift(step);
    step = previous[step];
  }
  return { distance: distance[end], path };
};

export const GraphShortestPath = () => (
  <CurveLesson
    title="Graphs and shortest paths"
    intro="A weighted graph stores a cost on every edge. Shortest-path search compares routes and keeps the cheapest total. Change the weights and watch the best route change."
    level="uni-3"
    strand="discrete"
    params={[
      { key: "w1", label: "Edge A-B", min: 0, max: 10, step: 0.5, initial: 2 },
      { key: "w2", label: "Edge B-D", min: 0, max: 10, step: 0.5, initial: 3 },
      { key: "w3", label: "Edge D-E", min: 0, max: 10, step: 0.5, initial: 2 },
    ]}
    build={({ w1, w2, w3 }) => {
      const edges: Edge[] = [
        { from: "A", to: "B", weight: w1, key: "AB" },
        { from: "A", to: "C", weight: 4, key: "AC" },
        { from: "B", to: "C", weight: 2, key: "BC" },
        { from: "B", to: "D", weight: w2, key: "BD" },
        { from: "C", to: "D", weight: 1, key: "CD" },
        { from: "C", to: "E", weight: 3, key: "CE" },
        { from: "D", to: "E", weight: w3, key: "DE" },
      ];
      const result = shortestPath("A", "E", edges);
      const pathPairs = new Set<string>();
      for (let index = 0; index < result.path.length - 1; index += 1) {
        const from = result.path[index];
        const to = result.path[index + 1];
        pathPairs.add(`${from}-${to}`);
        pathPairs.add(`${to}-${from}`);
      }
      const routeBreakdown = result.path
        .slice(1)
        .map((to, index) => {
          const from = result.path[index];
          const edge = edges.find(
            (entry) =>
              (entry.from === from && entry.to === to) ||
              (entry.from === to && entry.to === from),
          )!;
          return `${from}-${to} ${formatNumber(edge.weight, 1)}`;
        })
        .join(" + ");
      const position = (id: string) => nodes.find((node) => node.id === id)!;
      return {
        xMin: -10,
        xMax: 170,
        yMin: -10,
        yMax: 110,
        xStep: 1000,
        yStep: 1000,
        xLabel: "Layout x",
        yLabel: "Layout y",
        extra: ({ toX, toY }) => (
          <>
            {edges.map((edge) => {
              const from = position(edge.from);
              const to = position(edge.to);
              const active = pathPairs.has(`${edge.from}-${edge.to}`);
              const midX = (from.x + to.x) / 2;
              const midY = (from.y + to.y) / 2;
              return (
                <g key={edge.key}>
                  <line
                    x1={toX(from.x)}
                    y1={toY(from.y)}
                    x2={toX(to.x)}
                    y2={toY(to.y)}
                    stroke={active ? DIAGRAM_COLORS.a : "#6f6f6f"}
                    strokeWidth={active ? 4 : 1.5}
                  />
                  <text
                    x={toX(midX)}
                    y={toY(midY) - 5}
                    fill="var(--ui-foreground)"
                    stroke="var(--ui-background)"
                    strokeWidth={3}
                    strokeLinejoin="round"
                    paintOrder="stroke"
                    fontSize={12}
                    textAnchor="middle"
                  >
                    {formatNumber(edge.weight, 1)}
                  </text>
                </g>
              );
            })}
            {nodes.map((node) => (
              <g key={node.id}>
                <circle
                  cx={toX(node.x)}
                  cy={toY(node.y)}
                  r={11}
                  fill={result.path.includes(node.id) ? DIAGRAM_COLORS.a : "#393939"}
                  stroke="var(--ui-foreground)"
                  strokeWidth={1.5}
                />
                <text
                  x={toX(node.x)}
                  y={toY(node.y) + 4}
                  fill={DIAGRAM_COLORS.edge}
                  fontSize={12}
                  textAnchor="middle"
                >
                  {node.id}
                </text>
              </g>
            ))}
          </>
        ),
        plotTitle: "A weighted graph from A to E",
        caption: "Grey lines are edges with their costs. Blue lines and nodes show the cheapest route the search found. Every edge can be travelled in either direction.",
        plotLabel: `A weighted graph with edges A-B ${formatNumber(w1, 1)}, B-D ${formatNumber(w2, 1)} and D-E ${formatNumber(w3, 1)}. The shortest route from A to E is ${result.path.join(" to ")} with total ${formatNumber(result.distance, 1)}.`,
        rows: [
          { label: "Edge A-B", value: formatNumber(w1, 1) },
          { label: "Edge B-D", value: formatNumber(w2, 1) },
          { label: "Edge D-E", value: formatNumber(w3, 1) },
          { label: "Shortest route", value: result.path.join(" to ") },
          { label: "Edges in route", value: formatNumber(result.path.length - 1, 0) },
          { label: "Total cost", value: formatNumber(result.distance, 1) },
        ],
        steps: (
          <>
            <p className="break-words">
              The fixed edges are A-C 4, B-C 2, C-D 1 and C-E 3.
            </p>
            <p className="break-words">
              The search starts at A, then repeatedly visits the nearest unvisited node and relaxes its edges.
            </p>
            <p className="break-words">
              Best route: {result.path.join(" to ")} = {routeBreakdown} = {formatNumber(result.distance, 1)}
            </p>
          </>
        ),
      };
    }}
    explanation={
      <LessonExplanation
        intro="A graph has nodes joined by edges, and each edge has a cost. A shortest path minimises the total cost from a start node to an end node, not the number of edges."
        example={
          <>
            <p>
              Take the defaults A-B = 2, B-D = 3, D-E = 2 and the fixed edges
              A-C = 4, B-C = 2, C-D = 1, C-E = 3. One route is A to B to D to E
              with cost 2 + 3 + 2 = 7.
            </p>
            <p>
              Another route is A to C to E with cost 4 + 3 = 7. Both total 7, so
              either is a shortest route. Raising B-D to 5 makes the route
              through B cost 9, so the search keeps a route through C at 7.
            </p>
          </>
        }
        formula="d(v) = \min_{(u,v) \in E}\left(d(u) + w(u,v)\right)"
        tryThis={[
          "Set the A-B edge to 0.5 and keep the other weights at 2 and 3. The route through B falls to 5.5 and becomes the cheapest.",
          "Set the B-D edge to 5. The route through D costs more, so a route through C at 7.0 stays cheapest.",
          "Set the D-E edge to 0. The route through D drops by 2, so check whether it beats A to C to E.",
        ]}
      />
    }
  />
);
