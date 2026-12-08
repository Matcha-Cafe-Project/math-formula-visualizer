# Math formula gallery

Interactive maths visualisers for grades 10 to 12 and university years 1 to 4. The home page groups 51 lessons by level and has topic chips for algebra, functions, trigonometry, geometry, calculus, statistics and probability, matrices and vectors, sequences and series, complex numbers, logarithms and exponentials, differential equations, multivariable calculus, linear algebra, and discrete maths. Each card opens a page with sliders, number fields, a live drawing, a working panel and an explanation with a worked example, a typeset formula and prompts to try. Six original formula pages remain in a section below the curriculum gallery.

```sh
npm install
npm run dev
```

Build with `npm run build`, which builds the app and the Storybook. Run `npm run storybook` to open the component stories, or `npm run build-storybook` to build them alone.

The site is a Vite, React and TypeScript app with Tailwind CSS and UI SDK components. All values stay in the browser. Routing uses hash paths so it works on GitHub Pages.
