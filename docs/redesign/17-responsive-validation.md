# 17 Responsive validation

## Method
- Headless Chrome cannot render a window under 500px, so each width is tested inside an iframe of that width. Media queries follow the iframe width.
- Overflow measured from inside the page: each visible element's box is compared to the viewport; `scrollWidth` recorded.
- Screenshots checked by eye for clipping that the measurement cannot detect.

## Results (this round, after the component changes)

| Width | Dark | Light |
|---|---|---|
| 320 | PASS. `scrollW=320`, 0 offenders | PASS. `scrollW=320`, 0 offenders |
| 375 | PASS. 0 offenders | PASS. 0 offenders |
| 430 | PASS. 0 offenders | PASS. 0 offenders |
| 768 | PASS. 0 offenders | PASS. 0 offenders |
| 1024 | PASS. 0 offenders | PASS. 0 offenders |
| 1440 | PASS. 0 offenders | PASS. 0 offenders |
| 1920 | PASS. 0 offenders | PASS. 0 offenders |

The 320px `scrollWidth` of 324 recorded in the earlier QA round is no longer present.

## Screenshots (captured this round; viewed)
- Dark, Stack, 1440: viewed. Correct.
- Light, Stack, 1440: viewed. Correct.
- Light, Experience, 375: viewed. Correct.
- Dark, Experience, 375: viewed. Correct.
- Light, hero, 1440: viewed. Correct. "Ent" is the typewriter mid-animation.
- Captured, not separately viewed: dark hero 1440 and 375, light hero 375. Viewed in round one: dark hero 375, light and dark fold at 1440.

## Not performed
- Full-page captures at every width. Sections checked at 375 and 1440 only.
- Real devices and touch.

## Outstanding
None at the tested widths.
