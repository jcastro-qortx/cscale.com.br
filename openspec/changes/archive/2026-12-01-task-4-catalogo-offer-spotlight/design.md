# Design: Catalog Offer Spotlight & Full Details (`TASK-4`)

## Layout & State Strategy
1. **Progressive Enhancement Attribute (`data-catalog-enhanced`)**:
   - `#catalogo-grid` starts with `data-catalog-enhanced="false"` in static Hugo HTML so `.cat-card-full-details` is visible when JS is disabled (`no-js` / crawlers).
   - Synchronous inline script right after `#catalogo-grid` sets `data-catalog-enhanced="true"` before first paint, activating compact card mode for unselected cards and spotlight mode for `.is-selected`.
2. **DOM Order + Keyboard Focus Parity**:
   - Each `.cat-card` carries `data-offer-id="{{ .id }}"` and `data-order="{{ $idx }}"`.
   - When an offer is selected, `grid.prepend(selectedCard)` moves it to index 0 of `#catalogo-grid` so visual order (`grid-column: 1 / -1`) matches DOM/Tab order 100%, while `Flip.getState(cards)` tracks element references cleanly across the DOM move.
   - When deselected, cards are re-appended in `data-order` sequence inside the same `Flip` transition.
3. **Motion Choreography (`GSAP Flip`)**:
   - Guarded by `gsap && Flip && !reducedMQ.matches`, setting `.is-flipping` on `#catalogo-grid` to suppress CSS hover transitions during `Flip.from({ duration: 0.5, ease: 'power3.out', absolute: true, nested: true })`.
   - Inside the selected card, `.cat-card-full-details [data-detail-block]` animates smoothly (`y: 12 -> 0, opacity: 0 -> 1, stagger: 0.05`) after the card expands.
   - Smooth scroll alignment (`top - 96px`) uses `window.lenis` if present or `window.scrollTo({ behavior: reduced ? 'auto' : 'smooth' })`.
4. **Filter, Modal & Escape Coordination**:
   - Clicking a category tab updates visibility of `.cat-card` elements; if a selected card does not match the new filter, selection clears inside the same `Flip` batch.
   - Pressing `Escape` closes `#diagram-modal` if open; otherwise closes the active offer spotlight and returns focus to its `.cat-select-btn`.
5. **Responsive Safety**:
   - `#catalogo-grid` uses `grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr))` and `.cat-spotlight-columns` uses `grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr))` to prevent horizontal overflow on `390px` viewports.
