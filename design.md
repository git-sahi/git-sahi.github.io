# Portfolio Design System

This document records the approved visual direction for the personal portfolio. Treat the user's `visual board` folders and the approved purple-background dark prototype plus its beige-background light-mode counterpart as the visual source of truth. The goal is to reproduce that design faithfully, not reinterpret it as a generic developer portfolio.

## Creative direction

- Digital poetry with an expressive, editorial portfolio layout.
- Vivid, deliberate color and botanical / ASCII / halftone artwork, with clear reading order and usable controls.
- Use the supplied board for the visual character: `color and atmosphere`, `layout`, `typography`, and `elements`.
- Keep interface chrome restrained so the artwork and portfolio work provide the visual focus.
- Do not add generic AI-generated design patterns: purple gradients, gradient text, glows, glassmorphism, floating blobs, emoji, fake statistics, or decorative badges without a real purpose.

## Palette

Use these exact brand colors:

| Token | Color | Hex |
| --- | --- | --- |
| Egyptian purple | Primary brand purple | `#5F278B` |
| Cherry red | Botanical / detail accent | `#5C0A14` |
| Lemony | High-attention interactive accent | `#E9F95B` |

Light mode uses a warm beige / paper background with Egyptian purple for headings, navigation, and key text; lemony for filled buttons and selected states; and cherry red for botanical artwork and selected details. Dark mode uses a **solid Egyptian purple background**, lemony for strong headings and interactive emphasis, cherry red for artwork and details, and a light neutral for body copy. Do not use gradients. Keep text and controls readable at all sizes; if a color pairing lacks contrast, use a neutral foreground while preserving the palette roles.

Define colors as centralized design tokens so the two themes can be adjusted in one place. Do not scatter raw color values throughout components.

## Typography

- Use Open Sans throughout the interface.
- Use large, clear headings for editorial impact; let size and spacing establish hierarchy rather than making every heading extra-bold.
- Body copy should be concise, concrete, and comfortable to read.
- Use sentence case for labels and navigation. Avoid tiny, widely tracked all-caps labels.

## Page structure

Use a single-page portfolio with these sections in this order:

1. **Sticky navigation:** Home, About, Projects, Skills, Contact, plus one clear contact action.
2. **Hero:** name, a specific student developer introduction focused on AI/ML and software, GitHub and LinkedIn links, and one **Download my resume** button. Do not duplicate a “View Projects” call to action; the Projects navigation and section already provide that path.
3. **About:** a brief, personal introduction.
4. **Projects:** domain filter controls (All, AI/ML, Django, Web) and project cards with a concrete summary, relevant tags, and a GitHub link. Keep project information in one data source.
5. **Skills:** three visible, expanded groups, matching the approved prototype: AI / ML, Backend (Django), and Frontend & Tools. Show the skills immediately; do not hide them behind dropdowns or accordions.
6. **Contact:** concise invitation and a form for name, email, and message, with one Send Message action.

Do not display an empty Experience section. Keep the structure easy to extend if real experience content is added later.

The planned project set is exactly four entries: **House Price Prediction**, **Credit Card Approval Prediction**, **Django Study Tracker**, and **YOLO Object Detection for Visually Impaired People**. Use the résumé as the authoritative source for the first two and for final wording. Prior project conversations describe the Study Tracker as a Django app for subjects, study sessions, and a dashboard; they describe the YOLO project as object detection with distance estimates and voice output. Confirm each project's current status and exact implementation details against the résumé before presenting those details as completed work. Do not invent metrics or claim planned features are already implemented.

## Components and layout

- Build reusable components for navigation, buttons, project filters, project cards, skill groups, and form controls.
- Preserve the prototype's clear section divisions, generous spacing, left-aligned editorial hierarchy, and restrained rectangular cards.
- Project and skill cards should feel related without becoming generic dashboard tiles. Use thin borders and quiet surfaces; avoid a rounded pill treatment for every element.
- Keep shared spacing and corner-radius values in design tokens on a consistent 4-pixel spacing scale.
- Make the layout work on mobile, tablet, and desktop. Reflow card grids and navigation cleanly on narrow screens without shrinking text excessively.

## Themes

Provide both light and dark themes based on the paired approved prototypes. Keep content, section order, and component behavior consistent between themes; only theme tokens and their contrast treatments should change. Provide an obvious, accessible theme toggle and remember the visitor's choice when practical. Respect the operating-system theme on the first visit unless the user chooses a preference.

## Interaction and motion

- Navigation links scroll to their matching sections; the navigation remains available while scrolling.
- Project filters update the visible project cards and expose the selected filter state.
- Project cards and open skill cards may lift slightly on hover and keyboard focus, with a subtle neutral shadow or border change. No colored glow and no large scale effect.
- Buttons have clear hover, focus, pressed, and disabled states. Keep motion responsive to the visitor; nothing should bounce, pulse, spin, or move on its own.
- Use one restrained ease-out curve for interaction, such as `cubic-bezier(0.22, 1, 0.36, 1)`. Keep hover/press transitions around 120–180 ms and section entrances, if used, around 300–500 ms.
- Respect `prefers-reduced-motion`. Do not make scrolling, reading, or navigation depend on animation.

## Contact form behavior

The form must not imply that a message was delivered unless a real destination is configured and the submission succeeds. The current form opens a Gmail compose draft with the visitor's name, reply address, and message filled in; the visitor reviews and sends it in Gmail. Never silently discard a submitted message or fabricate a success state. Keep the recipient configurable in `siteContent.ts`.

## Content and imagery

- Use the supplied ASCII and halftone flowers, swirls, and cherry-red object references as selective decorative elements.
- Keep decorative artwork secondary to navigation, copy, and controls; ensure it does not reduce contrast or block interaction.
- Use real portfolio project names, descriptions, screenshots, and links when supplied. Project cards use screenshot areas, not illustrations; keep a readable placeholder until the owner supplies screenshots. Store supplied screenshots with the site so deployment does not depend on an external image host. Do not invent project outcomes, testimonials, user counts, or metrics.
- Keep résumé download pointed to a real résumé file once one is supplied.

