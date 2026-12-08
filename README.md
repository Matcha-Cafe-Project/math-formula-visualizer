# Math formula gallery

Interactive maths visualisers for grades 10 to 12 and university years 1 and 2. The home page groups lessons by level and has topic chips for algebra, functions, trigonometry, geometry, calculus, statistics and matrices. Each card opens a page with sliders, number fields, a live drawing and a working panel. Six original formula pages remain in a section below the curriculum gallery.

```sh
npm install
npm run dev
```

Build with `npm run build`, which builds the app and the Storybook. Run `npm run storybook` to open the component stories, or `npm run build-storybook` to build them alone.

The site is a Vite, React and TypeScript app with Tailwind CSS and UI SDK components. All values stay in the browser. Routing uses hash paths so it works on GitHub Pages.
