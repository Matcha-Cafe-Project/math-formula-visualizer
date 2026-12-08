# Math formula gallery

A gallery of interactive maths visualisers. The home page groups lessons by level, and topic chips filter them by strand. Each card opens a page with sliders, number fields, a live drawing and a working panel. Six original formula pages stay in a separate section under the gallery.

The site uses hash routing, so GitHub Pages can serve every page without server rewrites.

## Levels

| Id | Label | Intro |
| --- | --- | --- |
| grade-10 | Grade 10 | Linear algebra, measurement and the geometry that later work builds on. |
| grade-11 | Grade 11 | Quadratics, functions, coordinate geometry, trigonometry and first statistics. |
| grade-12 | Grade 12 | Calculus, advanced trigonometry, inverse functions and probability models. |
| uni-1 | University year 1 | Limits, derivatives, vectors, matrices and the normal distribution. |
| uni-2 | University year 2 | Definite integration, matrix transformations and multivariable ideas. |

## Topic strands

The filter row shows one chip per strand plus a show all chip. Clicking a strand chip filters the cards to that strand across every level. Clicking the active chip again clears the filter. Show all also clears it. Only one strand is active at a time.

| Id | Label |
| --- | --- |
| algebra | Algebra |
| functions | Functions |
| trigonometry | Trigonometry |
| geometry | Geometry |
| calculus | Calculus |
| statistics | Statistics and probability |
| matrices | Matrices and vectors |

## Gallery cards

Each card shows a static SVG preview, the title, a one line description, a tag for the strand and one tag for each level the lesson covers. The whole card is a link to the lesson page. Cards use the existing three, two, one column grid at desktop, tablet and phone widths.

The six original formulas appear in an "Original formula gallery" section below the curriculum sections. They keep their current cards and pages.

## Lesson distribution

| Lesson | Level section | Strand | Levels tagged |
| --- | --- | --- | --- |
| Rearranging and solving linear equations | Grade 10 | Algebra | Grade 10 |
| Volume and surface area of solids | Grade 10 | Geometry | Grade 10 |
| Arc length and sector area | Grade 10 | Geometry | Grade 10, Grade 11 |
| Factoring and expanding quadratics | Grade 11 | Algebra | Grade 10, Grade 11 |
| Simultaneous equations | Grade 11 | Algebra | Grade 11 |
| Function transformations | Grade 11 | Functions | Grade 11 |
| Mean, median and standard deviation | Grade 11 | Statistics and probability | Grade 11, Grade 12 |
| Unit circle and radians | Grade 11 | Trigonometry | Grade 11, Grade 12 |
| Inverse functions | Grade 12 | Functions | Grade 11, Grade 12 |
| Sine and cosine rules | Grade 12 | Trigonometry | Grade 12 |
| Trig identities | Grade 12 | Trigonometry | Grade 12 |
| Limits and continuity | Grade 12 | Calculus | Grade 12, University year 1 |
| Derivative at a point and tangent line | Grade 12 | Calculus | Grade 12, University year 1 |
| Vectors in 2D and 3D | University year 1 | Matrices and vectors | University year 1 |
| Dot and cross product | University year 1 | Matrices and vectors | University year 1 |
| Normal distribution and z-scores | University year 1 | Statistics and probability | University year 1 |
| Definite integral and area under a curve | University year 2 | Calculus | University year 1, University year 2 |
| Matrix multiplication and transformations | University year 2 | Matrices and vectors | University year 1, University year 2 |

## Shared lesson page

Every curriculum lesson uses one template. It shows the level and strand tags, an `<h1>` title, a one paragraph intro, and a two column layout on desktop. The left column holds the plot card or cards. The right column holds the working card, the controls card and a short "What it means" card.

The plot style matches the original pages: dark background, gray grid lines, blue curves, green support lines and purple accent points. Plots scale to their box through the shared `Plot` component.

Every control has a slider and a number field with the same range and step. Inputs show 1 decimal place unless the step is 1, then they show 0. Results show 2 decimals unless noted. Number cells use `tabular-nums`.

Working cards reserve space for status messages that change with the values, so the card height stays the same while a slider moves.

## Lesson controls

| Lesson | Controls | Range | Step | Input decimals | Result decimals |
| --- | --- | --- | --- | --- | --- |
| Linear equations | coefficient a | 0.1 to 5.0 | 0.1 | 1 | 2 |
| Linear equations | constant b | -20.0 to 20.0 | 0.1 | 1 | 2 |
| Linear equations | right side c | -20.0 to 20.0 | 0.1 | 1 | 2 |
| Volume and surface area | length, width, height | 1.0 to 10.0 | 0.1 | 1 | 2 |
| Arc length and sector area | radius r | 1.0 to 10.0 | 0.1 | 1 | 2 |
| Arc length and sector area | angle theta | 1 to 360 degrees | 1 | 0 | 2 |
| Quadratic factoring | roots p and q | -6.0 to 6.0 | 0.1 | 1 | 1 for roots and coefficients, 2 for vertex |
| Simultaneous equations | slopes m1, m2 | -5.0 to 5.0 | 0.1 | 1 | 2 |
| Simultaneous equations | intercepts b1, b2 | -10.0 to 10.0 | 0.1 | 1 | 2 |
| Function transformations | stretch a | -2.0 to 2.0 | 0.1 | 1 | 2 |
| Function transformations | horizontal shift h | -6.0 to 6.0 | 0.1 | 1 | 2 |
| Function transformations | vertical shift k | -8.0 to 8.0 | 0.1 | 1 | 2 |
| Mean, median, deviation | five values | 0.0 to 20.0 | 0.1 | 1 | 2 |
| Unit circle and radians | angle theta | -360 to 360 degrees | 1 | 0 | 2, radians 3 |
| Inverse functions | scale a | 0.2 to 3.0 | 0.1 | 1 | 2 |
| Sine and cosine rules | sides a and b | 1.0 to 10.0 | 0.1 | 1 | 2 |
| Sine and cosine rules | included angle C | 10 to 170 degrees | 1 | 0 | 1 for angles, 2 for lengths |
| Trig identities | angle theta | -360 to 360 degrees | 1 | 0 | 2 |
| Limits and continuity | parameter a | -5.0 to 5.0 | 0.1 | 1 | 2 |
| Limits and continuity | approach x | -6.0 to 6.0 | 0.1 | 1 | 2 |
| Derivative and tangent | coefficient a | -3.0 to 3.0 | 0.1 | 1 | 2 |
| Derivative and tangent | constant b | -10.0 to 10.0 | 0.1 | 1 | 2 |
| Derivative and tangent | point x0 | -5.0 to 5.0 | 0.1 | 1 | 2 |
| Definite integral | quadratic a | -2.0 to 2.0 | 0.1 | 1 | 2 |
| Definite integral | constant b | -5.0 to 5.0 | 0.1 | 1 | 2 |
| Definite integral | bounds lo and hi | -5.0 to 5.0 | 0.1 | 1 | 2 |
| Vectors in 2D and 3D | components x, y, z | -10.0 to 10.0 | 0.1 | 1 | 2 |
| Dot and cross product | vector components a1, a2, b1, b2 | -10.0 to 10.0 | 0.1 | 1 | 2 |
| Normal distribution | mean mu | -10.0 to 10.0 | 0.1 | 1 | 2 |
| Normal distribution | standard deviation sigma | 0.5 to 5.0 | 0.1 | 1 | 2 |
| Normal distribution | value x | -15.0 to 15.0 | 0.1 | 1 | 2 |
| Matrix transformations | entries a, b, c, d | -2.0 to 2.0 | 0.1 | 1 | 2 |

## Navigation

The header keeps the app name, the Gallery link and as many topic links as fit on one line at desktop widths. The topic links are every curriculum lesson followed by every original formula page. The app name and Gallery link never go into the overflow menu. The visible link count is measured again whenever the nav changes width, including at 1024, 1280, 1440, 1920 and 2560 pixels, and after the fonts load. The desktop nav does not wrap and does not scroll horizontally.

When topic links do not fit, a single More menu button sits at the end of the nav and opens a dropdown with the remaining links in the same order. The button reports aria-haspopup and aria-expanded. Enter or Space opens the menu, Escape closes it and returns focus to the button, and the arrow keys, Tab and Shift+Tab move through the items. The dropdown renders in the top layer, so no parent with hidden overflow can clip it, and it scrolls when it is taller than the viewport.

Below the medium breakpoint the horizontal nav is replaced by a hamburger button. The button opens a panel that lists the gallery, every curriculum lesson and every original formula page. The panel scrolls if it is taller than the screen, closes when a link is followed, and closes on Escape with focus returned to the hamburger button.

## Defaults chosen by Cafe

- Grade system: grades 10, 11 and 12 plus university year 1 and year 2, replacing NCEA level names.
- Topic strands: algebra, functions, trigonometry, geometry, calculus, statistics and probability, matrices and vectors.
- Lesson count: 18 curriculum lessons, with at least two per strand.
- Lesson placement: each lesson appears under one primary level section, while its tags list every level it applies to.
- Filter behaviour: one active strand at a time, clicking the active chip clears it, and the original formula section is hidden while a strand is active.
- Original six formula pages: kept in a separate section below the curriculum gallery.
- Desktop nav overflow: keep the app name and Gallery, fill the rest of the line with topic links, and move every link that does not fit into one More dropdown menu. No wrapping and no horizontal nav scroll.
- Mobile nav: hamburger menu below the medium breakpoint.
- Plot component: shared `Plot` SVG with an adaptive grid step and fixed viewBox.
- Reduced motion: hover transitions are cut to near zero and the card arrow does not move when the reader asks for reduced motion.

## Original formula pages

The six original pages keep their behaviour. See the page source and the original build notes for their full ranges. The straight line point-slope working shows the point value with 2 decimals, matching the other result values:

1. Pythagorean theorem
2. Quadratic formula
3. Circle area
4. Distance formula
5. Sine and cosine
6. Straight line equation

## Storybook

Every component in `src/components` has a story. New components `LessonCard`, `LessonPage`, `LessonPreview`, `Plot`, `StrandFilter` and `Tag` have stories with realistic content. Components that use routing are wrapped in `MemoryRouter`. `npm run build` builds the Storybook into `dist/storybook`.
