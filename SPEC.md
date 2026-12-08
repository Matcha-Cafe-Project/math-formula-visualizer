# Formula gallery

A gallery of six math formulas. The front page is a grid of formula cards. Each card links to a page where that formula is interactive, with controls and a live working panel.

## Gallery

The gallery is the home page. It shows the six formulas in this order:

1. Pythagorean theorem
2. Quadratic formula
3. Circle area
4. Distance formula
5. Sine and cosine
6. Straight line equation

The grid has three columns on desktop, two on tablet and one on phone. Each card shows the formula name, a short description and a static SVG preview of its visualizer. The whole card is a link to the formula page. The header nav links back to the gallery and to every formula.

All pages use hash routing, so the static GitHub Pages host can serve them.

## Shared controls

Every interactive page uses the same slider and number field. Both have the same minimum, maximum and step. A change in either updates the other. Inputs show 1 decimal place unless the step is a whole number. Every result shows 2 decimal places with grouping.

## Pythagorean theorem

The existing visualizer keeps its behavior. Leg a and leg b run from 0.1 to 100.0 in steps of 0.1. The slider, number field and dragged corner all use that range. Computed values a², b², c² and c show 2 decimals.

Presets: 0.3-0.4-0.5, 3-4-5, 5-12-13, 6-8-10, 8-15-17 and 60-80-100. A preset animates both legs over 560 ms.

The triangle diagram keeps the legend inside its SVG. The legend and its bottom padding reserve enough vertical room for the two lines of a², b² and c² text at every viewport size, so the row is not clipped on desktop.

## Quadratic formula

| Value | Range | Step | Input decimals | Result decimals |
| --- | --- | --- | --- | --- |
| a | 0.1 to 5.0 | 0.1 | 1 | 2 |
| b | -20.0 to 20.0 | 0.1 | 1 | 2 |
| c | -20.0 to 20.0 | 0.1 | 1 | 2 |

The page plots the parabola over x = -10 to 10. The y axis rescales to fit the curve. It shows the discriminant b² - 4ac, the roots and the vertex. The working panel shows the quadratic formula steps. A positive discriminant gives two roots, zero gives one double root, and a negative discriminant shows no real roots plus the complex roots.

## Circle area

| Value | Range | Step | Input decimals | Result decimals |
| --- | --- | --- | --- | --- |
| Radius r | 0.1 to 50.0 | 0.1 | 1 | 2 |

The circle is drawn to scale against a fixed grid with radius lines. The working panel shows area πr² and circumference 2πr with the substituted values.

## Distance formula

| Value | Range | Step | Input decimals | Result decimals |
| --- | --- | --- | --- | --- |
| Point 1 x and y | -10.0 to 10.0 | 0.1 | 1 | 2 |
| Point 2 x and y | -10.0 to 10.0 | 0.1 | 1 | 2 |

Both points are draggable on a fixed coordinate grid, and each coordinate also has a slider and number field for keyboard and typed input. The drawing shows the line, the delta x and delta y legs as a right triangle, and the midpoint. The working panel shows delta x, delta y, distance and midpoint with the formula.

## Sine and cosine

| Value | Range | Step | Input decimals | Result decimals |
| --- | --- | --- | --- | --- |
| Amplitude A | 0.1 to 5.0 | 0.1 | 1 | 2 |
| Frequency f | 0.1 to 5.0 | 0.1 | 1 | 2 |
| Phase | -180 to 180 degrees | 1 | 0 | 2 |

The plot draws sine and cosine from -360 to 360 degrees. The unit circle shows the phase angle with a ray and dot. The working panel shows the period 360 / f, the sine and cosine at the phase angle, and both equations with the inserted values.

## Straight line equation

| Value | Range | Step | Input decimals | Result decimals |
| --- | --- | --- | --- | --- |
| Slope m | -5.0 to 5.0 | 0.1 | 1 | 2 |
| Intercept b | -10.0 to 10.0 | 0.1 | 1 | 2 |

The page plots the line on a fixed grid with a rise over run triangle that runs 1 unit across wherever it fits inside the grid. The working panel shows the slope-intercept form y = mx + b and the point-slope form using the point at x = 1.

## Storybook

Every component in `src/components` has a story. The gallery card story includes all six formulas. Each new visualizer has stories for its normal state and its edge cases.

## Defaults chosen by Cafe

- Gallery order: the order listed above.
- Quadratic a: positive only, from 0.1 to 5.0, so the plotted parabola always has a finite vertex and remains easy to read.
- Quadratic plot window: x = -10 to 10 with a y axis that rescales.
- Circle drawing: fixed 110-unit box, so the circle size changes with the radius.
- Distance grid: -10 to 10 on both axes.
- Trig plot: -360 to 360 degrees with frequency measured in turns per 360 degrees.
- Line fixed point: x = 1 for the point-slope form. The rise over run triangle moves to a place where it stays inside the grid.
- Input decimal places: 0 for the integer phase range, 1 for every other input.
