# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A terminal-styled personal portfolio: React 19 + Vite 5, plain CSS, no router, no state library, no TypeScript. It is live at https://mahabdulkhaliq.github.io, and **every push to `main` deploys it** through `.github/workflows/deploy.yml` (`npm ci`, `npm run build`, publish `dist/`). A push is a release.

## Commands

```bash
npm install
npm run dev        # dev server on http://localhost:5173 (start.bat does install + dev on Windows)
npm run build      # static build to dist/
npm run preview    # serve the production build
```

There is no linter and there are no tests. `npm run build` is the check that the code compiles.

`resume\build.ps1` regenerates `public/resume.pdf` from `resume/resume.html` using headless Chrome or Edge.

## Architecture

- **Content is data.** All text, links, jobs, skills, projects and interests live in `src/content/*.js`, one file per section. Components import the file they need directly (there is no barrel). Content edits normally touch only these files.
- **One tab at a time.** The page is exactly one screen tall (`100dvh`) and reads as a terminal window. `src/tabs/index.js` lists the tabs (`id` used as the URL hash, `label` for screen readers, `short` name for the prompt line, `command` shown as the heading, `Panel` component). `App.jsx` is only the shell: it reads the tab from the URL hash, runs the tab switch and renders the open tab's `Panel` inside `main.window`. Each panel wraps its content in `<Section>`, a bordered box that is as tall as its contents, up to the space available.
- **Tab switching.** With animations on, `App.jsx` sets `data-closing` on `.window` so the box closes down to its command line, swaps the tab after `CLOSE_MS`, and the new `Section` goes through `data-state`: `typing` (the command types itself) → `opening` → `open`. The box closes and opens by animating `max-height` on `.clip` between zero and `--clip-h`, the height the output has on screen, which `Section.jsx` measures in a layout effect. The JS timing constants must match the CSS durations in `components/Section/Section.css`: `CLOSE_MS` ↔ `box-close`, and `OPEN_MS` is a little longer than `box-open` (both constants are in `Section.jsx`). While the box closes, the old command is backspaced away within `CLOSE_MS`. `TYPE_MS` and `AFTER_TYPING_MS` in `Section.jsx` set the typing speed. With animations off the new tab replaces the old one at once.
- **Fixed lines around the box.** `components/TopBar` (host line on the left, which links back to the first tab, and the animations toggle on the right) sits above the box. Below it come `components/PromptBar` (tab shortcuts and the resume link) and then `components/Footer` (the footer line with its typed jokes). All three are always on screen. When the prompt row is too narrow for every shortcut it scrolls sideways, and `<<` / `>>` buttons appear to move through it. The footer holds invisible copies of its line with every joke typed out, so it is always as tall as the longest one and nothing moves when a joke is typed.
- **Animations toggle.** `hooks/useMotion.js` follows `prefers-reduced-motion` until the visitor clicks the toggle, then remembers the choice in localStorage. It sets `data-motion="on|off"` on `.page` and provides `MotionContext`. The tab switch, the typed tagline (`Typer`) and the footer easter egg (`FooterLine`) only animate when motion is on. With motion off, Home shows the main tagline, "full-stack developer".
- **Layout.** Page width is capped at `62rem` in `styles/base.css`. Only the output inside the box scrolls (`.out-scroll`, which has the terminal-style scrollbar and takes keyboard focus after a switch). Experience is laid out as a log by `tabs/Experience/ExperienceTab.css`: each job's sticky `.job-head` (employer and dates in a left column on wide screens, above the title on a phone, then the role) stays at the top of the box until the next job's header pushes it out. The job itself is not a grid, because a sticky grid item only sticks within its own row; the rest of the job is indented instead.
- **Opening sections.** `components/Reveal` is the region that slides open and closed (instantly with motion off). `components/Fold` is a "▸ title" row that opens one (see below). Projects shows each project as a Fold (`▸ name year`, with its `tags` as small boxed labels under it, after any `standout` tags filled in green with a star ("personal" in pink with a heart), then "Stack:") that opens to its summary, optional `details` and links; its screenshot stays visible as a thumbnail and grows while it is open. The screenshot is on the right (under the text on a phone), so the name never moves as it grows. A project with `startOpen: true` (Voltway) starts open whatever the sort, and every match is open while searching. A project's tags, "Stack:" and links are the Fold's `foot`, after its body: under the name while closed, and pushed down below the summary while open, like a job's skills. Experience shows each job as its title and dates, a `▸ Highlights` row for its `highlights` (open by default for the first job only), a closed row per entry in `areas` (`▸ title` with `dates · role` under it), then its skills, so the list stays short on a phone. Projects label their stack "Stack:" and jobs their `skills` "Skills:", both with the shared `.tags-label`. The Projects search, sort and match count sit in a sticky `.project-head`, and an open project's title sticks below it.
- **Images.** `components/Photo` shows the image, or a labelled dashed placeholder if the file is missing. Photos are in `public/photos/` and project screenshots in `public/projects/`. A project with `image: ''` gets no image area at all. Paths are relative (`./photos/...`) because Vite's `base` is `'./'`.

## CSS

Styles sit next to their components (`Foo/Foo.jsx` imports `./Foo.css`). `src/main.jsx` imports the global `styles/base.css` (tokens, reset, page layout) and `styles/shared.css` (classes several tabs use: `.row`, `.meta`, `.points`, `.prose`, `.cursor`, `.text-button`, `.caption` for italic, centred picture captions) before `App`. The rest of the CSS is bundled in module import order. So when two rules of equal specificity overlap, the stylesheet imported later wins. For example, `Projects.css` overrides `.photo`'s aspect ratio only because `Projects.jsx` imports `Photo` first. Keep this in mind when you move rules between files. Colours come from the custom properties in `base.css` (`--bg`, `--text`, `--dim`, `--rule`, `--green`, `--amber`, `--pink`). The phone breakpoint is `max-width: 720px`.

## Sticky headers and collapsible sections

Experience uses both, and they are meant to be reused on other tabs (About, Projects). What worked, and the traps hit building it:

- **Collapsible rows.** Use `components/Fold` (`<Fold title sub startOpen heading="h3|h4" className>`): a heading holding a button with `aria-expanded` and `aria-controls`, "▸ title" and an optional sub-title, with the body in a `Reveal`. Experience's areas, About's story parts and education, and each project use it. While open, its title sticks at `top: var(--fold-top, 0px)`. Don't build another slide-open: `Reveal` already animates `grid-template-rows` 0fr→1fr, hides closed content from screen readers and the Tab key with a delayed `visibility`, and turns animation off with `data-motion='off'`. Its `.reveal-body` has no padding, so a closed row takes no height. Spacing goes on the children. Sort or default-open rows in the component (`byDate`, `startOpen`), not by hand-ordering the content file. On a phone, a few closed rows read far better than long open text.
- **A rotating ▸ marker** needs `width: 1ch`, `justify-self: start` and `align-self: start`. Without `align-self`, a title that wraps stretches the marker's box, and the marker swings down and to the right as it turns.
- **Sticky headers inside the box.** `.out-scroll` is the scroll container, so use `position: sticky; top: 0` with `background: var(--bg)`. End the header with a dashed rule (`1px dashed color-mix(in srgb, var(--dim) 60%, var(--bg))`, since `--rule` is too faint) so that text cut off under it doesn't look like it fades into the page. Give it a matching negative `margin-top` and `padding` so nothing shows above it. Add `.out-scroll:has(.your-head) { scroll-padding-top: … }` (larger on a phone) so that focused items scroll clear of it.
- **A sticky element only sticks within its containing block.** Inside a grid, that's its own grid area. So a header that must stick through a whole entry can't be a grid item next to the rest. Make the header itself the grid, and indent the rest of the entry to line up (`.job-head` and `--job-left`).
- **Stacked sticky headers.** A second header sticks below the first: set the first header's height as `--fold-top`. A layout effect plus a `ResizeObserver` sets that height in px on the entry (see `Job` in `Experience.jsx`), because the outer header's height changes when its title wraps. Give the outer header a higher `z-index` (2 over 1), or an inner title that is scrolling out paints over it. Only make an inner title sticky while it is open (`:has(> h4 > [aria-expanded='true'])`).
- **No floats next to sticky titles.** A block beside a float is narrowed to the float's edge, so a stuck title would be too, and text scrolling under it would show past its end. About puts its portrait in a sticky right-hand grid column on wide screens instead of floating it. On a phone it renders a second copy at the top of the first story part (CSS hides one of the two): a thumbnail floated right with the text wrapping round it, which a magnifying-glass button enlarges to a centred photo with its caption. That float is safe because it sits under the title, inside the body, never beside a sticky title.
- **Closing from a stuck title.** Before collapsing, scroll the container back by how far the row's top sits above its title (`toggle` in `Fold`). Otherwise the reader ends up past the row they just closed.

## Working in this repo

- Commit or push only when asked. The user often wants to review changes in the local preview first.
- Project screenshots were taken with headless Edge at a fixed window size, with `--force-prefers-reduced-motion` so the portfolio shows the static tagline:
  `msedge --headless=new --hide-scrollbars --window-size=1280,800 --force-device-scale-factor=1 --force-prefers-reduced-motion --virtual-time-budget=6000 --screenshot=<path>.png <url>`
- `photo-originals/` holds the full-size source photos and is git-ignored. Only the resized copies in `public/` are published.
