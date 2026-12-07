# Pythagorean theorem visualizer

An interactive right triangle. Its three squares show that the areas on the two legs add up to the area on the hypotenuse. People change the legs with sliders, number fields, or by dragging a triangle corner.

## Leg values

| Value | Range | Step | Input decimals | Result decimals |
| --- | --- | --- | --- | --- |
| Leg a | 0.1 to 100.0 | 0.1 | 1 | 2 |
| Leg b | 0.1 to 100.0 | 0.1 | 1 | 2 |

The slider, the number field and the dragged corner all use the same range and step. A change in one place updates the other two. Values snap to 0.1.

Computed values: a², b², c², the sum a² + b², and c. All show exactly 2 decimal places, with grouping (for example 10,000.00).

## Diagram

The diagram draws the right triangle, the square on each leg, and the square on the hypotenuse. A legend below the drawing shows a², b² and c² with their values.

The viewBox grows around the drawing and the legend, so every part is visible at every value. Strokes use `vector-effect="non-scaling-stroke"`, so their width stays the same on screen. Label text and handles are sized in screen pixels: the component measures the drawing and converts those sizes into viewBox units, so they keep the same size while the drawing scales, including during a corner drag. Labels sit below the drawing, so they never overlap a square or leave the canvas.

## Dragging

Each corner handle changes one leg. The pointer movement is converted to leg units using the current drawing scale, then clamped to 0.1 to 100 and snapped to 0.1. The viewBox keeps adjusting during the drag, so labels and the full drawing stay inside the canvas.

## Presets

| Label | a | b | c |
| --- | --- | --- | --- |
| 0.3-0.4-0.5 | 0.3 | 0.4 | 0.5 |
| 3-4-5 | 3 | 4 | 5 |
| 5-12-13 | 5 | 12 | 13 |
| 6-8-10 | 6 | 8 | 10 |
| 8-15-17 | 8 | 15 | 17 |
| 60-80-100 | 60 | 80 | 100 |

A preset animates both legs to the new values over 560 ms. The value is snapped to 0.1 at every frame.

## Layout

On phones the canvas sits above the controls. On larger screens the canvas and the controls sit side by side. The working panel stays visible and shows the same formatted values as the diagram.

## Storybook

Storybook uses the React + Vite + TypeScript setup from the Cafe template. Stories cover the triangle SVG, the leg slider with its number field, the working panel, the presets bar, the card and the layout. The triangle and working panel stories include a = 0.1 with b = 100 and a = 100 with b = 100.

Run `npm run storybook` for the local Storybook. `npm run build` builds the app and the Storybook.

## Defaults chosen by Cafe

- Presets: the four existing triples plus 0.3-0.4-0.5 and 60-80-100.
- Diagram labels: a legend below the drawing, so they cannot overlap the squares.
- Animation duration: 560 ms.
