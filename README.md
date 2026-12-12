# @mapconductor/js-for-maplibre

The framework-independent half of the MapConductor MapLibre provider:
controller, overlay renderers and layers, designs, view state, zoom/altitude
conversion and the Web Worker bootstrap. UI bindings add only a map view on
top: `@mapconductor/vue-for-maplibre` today, `react-for-maplibre` later
(see `../VUE_PORT.md`, step 2c).

Moved out of react-for-maplibre without behaviour changes. Until react-for-maplibre
is switched over, the same code exists in both places: fix bugs in both.

Apps do not install this directly; it comes with the binding package.

```shell
npm run build   # tsup + bundled worker + style.css
npm test        # 55 node:test cases, no DOM or WebGL needed
```
