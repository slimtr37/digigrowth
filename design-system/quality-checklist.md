# Digi Growth design lab: acceptance checklist

## Before suggesting merge
### Repository integrity
- [ ] Production `main` still points to the prior live code, except for explicitly approved releases.
- [ ] Existing logo assets unmodified.
- [ ] All English and Arabic navigation links still work.
- [ ] Experimental files live only in `design-lab/`.
- [ ] No placeholder success stories or invented statistics.

### Animation correctness
- [ ] Green dot begins first and has clear intent.
- [ ] Original SVG colors/path geometry preserved without redrawing.
- [ ] No visible discontinuity where dot crosses between paths.
- [ ] Full original wordmark comes into view.
- [ ] Hero copy and CTA emerge over a *subdued* logo background.
- [ ] Intro ends in a quiet, static state.
- [ ] Replay works repeatedly; Skip works at every frame.
- [ ] No animation overlays prevent interaction with accessible site content.
- [ ] Reduced-motion mode immediately renders final content.
- [ ] Initial HTML without JS renders useful hero content.

### Responsive and accessibility
- [ ] 320px phone, 375px phone, 768px tablet, 1024px laptop, 1440px+ desktop.
- [ ] Test iOS Safari, Android Chrome and a desktop browser.
- [ ] No horizontal overflow or clipped wordmark.
- [ ] Contrast remains legible on blurred backgrounds.
- [ ] Keyboard focus remains clear and reaches visible controls in sensible order.
- [ ] Tab focus never moves to hidden hero links during intro.
- [ ] No text/content flashes during asset loading.

### Performance
- [ ] Test on throttled mobile hardware/network.
- [ ] Measure long tasks, largest-contentful paint, animation frame drop and layout shift.
- [ ] Prefer transform/opacity for large layers, SVG strokes limited to short sequence.
- [ ] No third-party animation dependencies without a measurable benefit.

### Preview and release
- [ ] Provide a downloadable **self-contained** preview with instructions.
- [ ] Record what was actually browser-tested versus only source-checked.
- [ ] User explicitly approves visual direction.
- [ ] Merge only after explicit publish instruction.
- [ ] Verify GitHub Pages deployment and offer a rollback plan.
