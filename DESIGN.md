---
name: Contract Extractor Demo
description: A contract page on the portfolio's dark desk, with the model's quote struck through in highlighter by code.
colors:
    charcoal-ground: '#15130f'
    charcoal-elevated: '#1c1913'
    charcoal-elevated-hover: '#242017'
    warm-ivory: '#f2ede4'
    warm-taupe: '#a39a8a'
    hairline-border: 'rgba(242, 237, 228, 0.1)'
    hairline-strong: 'rgba(242, 237, 228, 0.18)'
    cube-yellow: '#ffd500'
    cube-green: '#009e60'
    cube-orange: '#ff7a00'
    cube-red: '#c41e3a'
    cube-blue: '#1257d6'
    link-blue: '#5b8fef'
    sheet-white: '#ffffff'
typography:
    title:
        fontFamily: '"Space Grotesk", "Inter", sans-serif'
        fontSize: 'clamp(1.9rem, 3vw, 2.4rem)'
        fontWeight: 600
        lineHeight: 1.2
        letterSpacing: '-0.02em'
    subtitle:
        fontFamily: '"Space Grotesk", "Inter", sans-serif'
        fontSize: '1.5rem'
        fontWeight: 600
        lineHeight: 1.2
        letterSpacing: '-0.015em'
    value:
        fontFamily: '"Inter", sans-serif'
        fontSize: '1.25rem'
        fontWeight: 600
        lineHeight: 1.35
    body:
        fontFamily: '"Inter", sans-serif'
        fontSize: '1rem'
        fontWeight: 400
        lineHeight: 1.7
    quote:
        fontFamily: '"Inter", sans-serif'
        fontSize: '0.9375rem'
        fontWeight: 400
        lineHeight: 1.7
    caption:
        fontFamily: '"Inter", sans-serif'
        fontSize: '0.875rem'
        fontWeight: 400
        lineHeight: 1.7
    colophon:
        fontFamily: '"Inter", sans-serif'
        fontSize: '0.8125rem'
        fontWeight: 400
        lineHeight: 1.7
rounded:
    xs: '2px'
    full: '50%'
spacing:
    page-x: '32px'
    page-x-sm: '20px'
    desk-gap: '56px'
    desk-gap-sm: '40px'
    block: '32px'
    term-gap: '28px'
    spine-inset: '20px'
components:
    icon-button:
        backgroundColor: 'transparent'
        textColor: '{colors.warm-ivory}'
        rounded: '{rounded.full}'
        size: '40px'
    icon-button-hover:
        backgroundColor: '{colors.charcoal-elevated-hover}'
    icon-button-active:
        backgroundColor: '{colors.charcoal-elevated}'
    sheet:
        backgroundColor: '{colors.sheet-white}'
        rounded: '{rounded.xs}'
    mark:
        backgroundColor: '{colors.cube-yellow}'
        rounded: '{rounded.xs}'
        padding: '1px 4px'
    margin-flag:
        backgroundColor: '{colors.cube-yellow}'
        rounded: '{rounded.xs}'
        width: '6px'
    sticker:
        rounded: '{rounded.xs}'
        size: '10px'
    term-name:
        textColor: '{colors.warm-taupe}'
        typography: '{typography.caption}'
    term-value:
        textColor: '{colors.warm-ivory}'
        typography: '{typography.value}'
    contract-row:
        textColor: '{colors.warm-taupe}'
        typography: '{typography.caption}'
        padding: '10px 0'
    text-link:
        textColor: '{colors.cube-yellow}'
        typography: '{typography.caption}'
---

# Design System: Contract Extractor Demo

## Overview

**Creative North Star: "The Marked Page on the Desk"**

This page lives in the world of the owner's portfolio (megistos.ch) and inherits its design system, recorded in `..\portfolio\DESIGN.md`. That file stays the binding reference for everything this one does not restate. Taken over unchanged: the charcoal ground and its two elevated steps, warm ivory and warm taupe text, Space Grotesk headings over Inter, ivory hairlines, flat chrome with no card shadows, cube sticker colours as the only accents, the 3px accent spine, and 40px round icon buttons.

What is specific to this page is the object on the desk. Where the portfolio lights a Rubik's cube, this page lights one sheet of paper: a rendered contract page, white, carrying the portfolio's photograph shadow. The model's quote is struck through on it in cube yellow, the way a reader marks a line with a highlighter, and a small flag in the page margin shows where the mark is. Everything else on the page is quiet chrome that explains the mark: the claim, the three terms, the status of each quote, and what a mark does and does not prove.

The page refuses the chat-style "AI answer" panel with a confidence badge. There is no hero, no call to action, no card, and no eyebrow label above any heading.

**Key Characteristics:**

- One lit object: the contract sheet is the only white surface and the only element with a shadow
- Cube yellow means "marked": the highlighter, the margin flag, the selected term's spine, the way back to the marked passage, the focus ring and the text selection
- Verification status is a 10px sticker square in cube green, orange or red, always followed by a sentence that says the same thing in words
- Two panes on desktop (contract left, terms right and sticky); one column on small screens in the order claim, contract page, terms, proof
- The only motion with meaning is the marker stroke, drawn line by line when a term is selected

## Colors

The portfolio's charcoal and ivory ground, with four of the cube's sticker colours put to work as a highlighter and three status stickers.

### Primary

- **Cube Yellow** (`cube-yellow`): The highlighter. Fills the marks on the sheet and the margin flag, colours the selected term's spine, the "Back to the marked passage" link, the focus ring and the page's text selection. It never marks anything that is not selected, focused or marked.

### Secondary

- **Cube Green** (`cube-green`): Sticker for a quote found word for word.
- **Cube Orange** (`cube-orange`): Sticker for a quote found after normalising line breaks and typography.
- **Cube Red** (`cube-red`): Sticker for a quote that is not in the contract.

### Tertiary

- **Cube Blue** (`cube-blue`): Only as the text selection on the sheet, at 28% alpha, so selected contract text does not read as a highlighter mark.
- **Link Blue** (`link-blue`): Cube blue lightened for running-text links in the colophon. Cube blue itself reaches about 3:1 against the ground; this step reaches about 5.9:1. It is a tint of a sticker colour, used for small link text only, and is a divergence from the portfolio, which sets links in cube blue.

### Neutral

- **Charcoal Ground** (`charcoal-ground`): Page background and `theme-color`.
- **Charcoal Elevated** (`charcoal-elevated`): Pressed state of the round buttons.
- **Charcoal Elevated Hover** (`charcoal-elevated-hover`): Hover state of the round buttons.
- **Warm Ivory** (`warm-ivory`): Headings, term values, quotes, the masthead name, the current contract. Unselected term values sit at 82% alpha and rise to full ivory on hover.
- **Warm Taupe** (`warm-taupe`): Lede, term names, status sentences, pager count, proof text, colophon, notes.
- **Hairline Border** (`hairline-border`): Rules above the contract list and the proof, borders of the contract rows and the empty-sheet message.
- **Hairline Strong** (`hairline-strong`): Round button border and the resting term spine. The same ivory rises to 32% alpha (round button hover border, outlined sticker) and 45% alpha (term spine on hover); a pressed term spine is full ivory.
- **Sheet White** (`sheet-white`): The contract page. The only white on the page.

### Named Rules

**The Yellow Means Marked Rule.** Cube yellow appears only on the mark itself and on what points to it or is currently selected or focused. It is never a decorative accent.

**The Sticker Says It Twice Rule.** A status sticker never stands alone. The sentence beside it states the status in words ("Quote found word for word on page 4"), and the sticker is hidden from assistive technology.

**The Outlined Sticker Rule.** When the model found no such term, the sticker is an empty square with a 1px ivory outline at 32% alpha. No colour is spent on an absence.

## Typography

**Display Font:** Space Grotesk 600 (with Inter, sans-serif fallback)
**Body Font:** Inter 400, 500, 600 (sans-serif fallback)

**Character:** The portfolio's pairing, at smaller sizes. Space Grotesk carries the two headings; Inter carries everything a visitor reads or selects. Both are self-hosted through Fontsource.

### Hierarchy

- **Title** (600, `clamp(1.9rem, 3vw, 2.4rem)`, line-height 1.2, tracking -0.02em, balanced wrap): The one-line claim, the page's `h1`. Fixed at 1.75rem below 900px. This is the portfolio's Title step; the page has no display-size moment.
- **Subtitle** (600, 1.5rem, line-height 1.2, tracking -0.015em): The proof heading, the page's only `h2`.
- **Value** (Inter 600, 1.25rem, line-height 1.35): The extracted value of a term. The loudest Inter on the page.
- **Body** (400, 1rem, line-height 1.7): Lede and proof text in warm taupe, at a measure of 52 to 56ch.
- **Quote** (400, 0.9375rem, ivory, measure 60ch): The model's quote under the selected term, set in typographic quotation marks.
- **Caption** (400, 0.875rem): Term names, status sentences, pager count (tabular figures), contract rows, masthead, notes. The current contract row is 600.
- **Colophon** (400, 0.8125rem, measure 90ch): Dataset attribution and model line.

### Named Rules

**The Contract Sets Its Own Type Rule.** Text inside the sheet belongs to the PDF and is never restyled. The page's typefaces stop at the sheet's edge.

## Layout

The page is a centred column (max-width 1360px, 32px side padding, 64px bottom padding) holding a masthead, the desk and a colophon.

The desk is a two-column grid, `minmax(0, 7fr) minmax(320px, 5fr)` with a 56px gap, aligned to the top. The left column holds the pager (40px tall, 16px above the sheet) and the sheet at the full column width. The right column is sticky (`top: 24px`) with 56px of top padding, so the claim starts level with the top of the sheet rather than with the pager. It stacks the claim and lede, the contract list or single contract line, the terms (28px apart, each with a 3px spine and a 20px inset), and the proof block (48px above, hairline rule, 28px padding).

Below 900px the desk becomes a single column with a 40px gap and 20px side padding. The right column dissolves (`display: contents`) and the claim moves to the front, giving the order claim, contract page, terms, proof. The mark has to be in the first phone viewport, so the claim is the only thing allowed above the sheet.

The sheet is never rendered narrower than 680px. In a narrower column the frame scrolls sideways with a thin scrollbar, and its scroll position starts 34px left of the marked text so the mark and its flag are in view. Vertical rhythm outside the terms runs on 16, 24, 32, 48 and 64px.

### Named Rules

**The Mark First Rule.** On any screen the first viewport contains the sheet with a mark on it. Nothing but the claim may stand between the masthead and the sheet on small screens.

**The Readable Sheet Rule.** The contract is rendered at 680px or wider and scrolls sideways when the column is narrower. It is never scaled down to fit.

## Elevation & Depth

Chrome is flat, as in the portfolio: ground, hairlines, and tonal steps on hover and press. The sheet is the one physical object and carries the portfolio's photograph shadow. Nothing else has a shadow.

### Shadow Vocabulary

- **Photograph shadow** (`box-shadow: 0 20px 60px -20px rgba(0, 0, 0, 0.6)`): The contract sheet only.

### Named Rules

**The One Lit Object Rule.** The sheet is the only white surface and the only shadowed element on the page. The empty and error states of the sheet are an outlined placeholder in the same proportions, without fill or shadow, because there is no paper to light yet.

## Shapes

Small things are nearly square: the sheet, the marks, the margin flag and the stickers share a 2px radius, which reads as cut paper and cube stickers. The round icon buttons are full circles. Nothing else has a radius.

Borders are 1px ivory hairlines. The exception is the accent spine: a 3px left border on each term with a 20px text inset, kept on small screens as well.

The marks deliberately overshoot the text they cover, by 4px at each end and 1px above and below, the way a marker stroke runs past the line.

## Components

### The Sheet (signature component)

One PDF page rendered to a canvas on a white sheet (2px radius, photograph shadow, letter proportions until the page's own size is known), with a transparent, selectable text layer on top. The canvas fades in over 200ms when the page is ready. If the contract or the data cannot be loaded, the sheet's place is taken by an outlined placeholder with a plain sentence in warm taupe.

### The Highlighter Mark (signature component)

One cube yellow rectangle per line of the quote, measured from the page's own text and laid between the canvas and the text layer with `mix-blend-mode: multiply`, so the contract's black text stays black on yellow and overlapping strokes deepen. Each stroke is wiped in from left to right (320ms, `cubic-bezier(0.16, 1, 0.3, 1)`), and each following line starts 70ms after the one before. The marks are decorative for assistive technology; the quote itself is in the term list.

### The Margin Flag

A 6px wide cube yellow bar in the page margin, 18px left of the text's left edge (never closer than 6px to the sheet's edge), spanning the marked lines plus 3px above and below. It makes a one-line quote findable at a glance. It appears with a 240ms fade and vertical grow.

### Terms

A list, not cards. Each term is a spine (3px, `hairline-strong`), a caption-size name in taupe, the value at Value size, and a status line with a sticker.

- **Selectable:** A term whose quote was found is a button over the whole head. Hover lifts the spine to 45% ivory and the name and value to full ivory; press makes the spine full ivory.
- **Selected:** The spine turns cube yellow, the value is full ivory, and the quote appears below in typographic quotation marks. Selecting a term turns to its page and scrolls the mark to the centre of the view.
- **Not selectable:** A term with no located quote is plain text. If the model gave a quote that is not in the contract, the quote is always shown.

### Stickers

A 10px square, 2px radius, before the status sentence. Green: word for word. Orange: found after normalising. Red: quote not in the contract. Outlined: term not found.

### Round Icon Buttons

The pager's previous and next buttons: 40px circles, transparent, 1px `hairline-strong` border, ivory chevron drawn as an inline SVG stroke. Hover fills with `charcoal-elevated-hover` and lifts the border to 32% ivory; press fills with `charcoal-elevated`; disabled is taupe at 40% opacity. Colour changes take 160ms.

### Text Links

- **Back to the marked passage:** Cube yellow, caption size, 600, pushed to the right end of the pager. Shown only while the visitor is on a page other than the marked one.
- **Masthead name:** Ivory, 600, links to the portfolio.
- **Colophon links:** `link-blue`, 600.
- All underline on hover with a 0.2em offset.

### Contract List

Rows between hairlines, company left and contract type right, caption size in taupe. The current contract is ivory and 600; hover turns a row ivory. With a single contract the list is replaced by one ivory line under a hairline.

### Focus and Selection

Every focusable element takes a 2px cube yellow outline at a 3px offset. Text selected on the page is cube yellow with ground-coloured text; text selected on the sheet is cube blue at 28% alpha.

### Motion

One easing curve (`cubic-bezier(0.16, 1, 0.3, 1)`) for everything. Under `prefers-reduced-motion: reduce` the mark and the flag appear at once without animation, all transitions take 0ms, and the scroll to the mark is instant.

## Do's and Don'ts

### Do:

- **Do** read `..\portfolio\DESIGN.md` first; this page inherits its ground, text colours, typefaces, hairlines and flat chrome unchanged.
- **Do** keep the sheet the only white, shadowed surface (`0 20px 60px -20px rgba(0, 0, 0, 0.6)`, 2px radius).
- **Do** keep cube yellow for the mark, the flag, and what is selected or focused.
- **Do** put a sentence beside every status sticker that states the status in words.
- **Do** blend marks with `multiply` so the contract's text stays readable through them.
- **Do** keep the small-screen order claim, contract page, terms, proof, and render the sheet at 680px or wider with sideways scrolling.
- **Do** show marks, flag and scrolling without animation under `prefers-reduced-motion: reduce`.

### Don't:

- **Don't** introduce an accent that is not a cube sticker colour. `link-blue` is the one recorded tint and is for small running-text links only.
- **Don't** put a shadow, a fill or a card border around the terms, the proof or any other chrome.
- **Don't** use green, orange or red for anything but the verification status of a quote.
- **Don't** restyle, recolour or scale down the contract's own text.
- **Don't** replace the status sentence with a badge, a percentage or a confidence score.
- **Don't** add a filled rectangular button; actions are round icon buttons, text links and selectable rows.
