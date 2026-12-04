# Engineering Instructions

These instructions apply to the portfolio project. Read `design.md` before making visual changes. Treat the user's approved light and dark portfolio prototypes and the labeled `visual board` folders as the design source of truth.

## Goals

- Build a portfolio that matches the approved visual direction and works well on mobile, tablet, and desktop.
- Make the code understandable and easy for the portfolio owner to maintain without needing Codex for routine content or styling changes.
- Prefer clear, small, reusable pieces over clever abstractions or oversized files.

## Architecture

- Give each major page section its own component.
- Keep presentation, content data, and interaction logic separate where practical.
- Use shared components for repeated UI such as buttons, navigation links, project cards, filters, skill groups, and form controls.
- Keep project content in one source of truth; do not duplicate project data across components.
- Centralize colors, type, spacing, radii, and theme values as design tokens. Use the light/dark theme tokens instead of duplicating whole pages.
- Use descriptive file, component, variable, and CSS class names. Keep functions focused and files reasonably sized.
- Avoid unnecessary dependencies. Add a package only when it solves a concrete need that cannot be handled cleanly with the existing stack.

## Owner-friendly code

- Favor ordinary, readable patterns over clever shortcuts or premature abstraction.
- Keep editable content (projects, skills, social URLs, résumé path, and contact destination) in clearly named configuration or data files when appropriate.
- Add short comments only where they clarify a non-obvious decision. Do not narrate obvious code.
- When explaining a change, identify the small set of files and values the owner can edit later.
- Do not replace the approved design with a generic template or introduce visual decisions that conflict with `design.md`.

## Accessibility and responsive behavior

- Use semantic HTML and the correct element for each interaction.
- Ensure every control is keyboard accessible, has a visible focus state, and has an accessible name.
- Maintain readable contrast in both themes; do not rely on color alone to communicate state.
- Respect reduced-motion preferences.
- Check that navigation, project filters, theme selection, résumé download, and contact behavior remain usable at narrow widths and with a keyboard.

## Reliability and performance

- Keep images appropriately sized and avoid loading decorative assets that are not used.
- Prefer lightweight CSS and existing project tools; avoid unnecessary runtime code.
- Do not claim that the contact form works until it is connected to a real destination and success/failure behavior is implemented.
- Do not fabricate personal details, résumé content, project facts, metrics, testimonials, or links. Use clearly marked placeholders only when needed for a prototype.

## Change workflow

- Before implementation, inspect the existing project and follow its framework, conventions, and package manager.
- Make focused changes that preserve the approved layout and behavior.
- After a functional or visual change, check the affected interaction and inspect the page at desktop and narrow/mobile widths. Report what was checked and any limitation; do not claim checks that were not performed.
- Do not add automated tests or run a test suite unless the user requests it. If the user requests verification, use the existing project checks where possible and report results accurately.
- Keep the persistent design decisions in `design.md`; update it when the user explicitly changes an approved design choice.
