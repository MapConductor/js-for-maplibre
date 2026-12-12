// The framework-independent half of the MapLibre provider: controller, overlay
// renderers, layers, designs, view state and the worker bootstrap. A UI binding
// (`vue-for-maplibre`, and later `react-for-maplibre`) adds only its map view
// component on top. See VUE_PORT.md.
//
// Moved out of react-for-maplibre without changes, except that
// `useMapLibreViewState` (a React hook) stays with the React binding.
export { MapLibreProvider } from './MapLibreProvider';
export { MapLibreViewController } from './MapLibreViewController';
export { MapLibreDesign } from './MapLibreDesign';
export { MapLibreViewState } from './MapLibreViewState';
export type { MapLibreMapDesignType } from './MapLibreDesign';
export type { MapLibreViewStateInterface, MapLibreViewStateParams } from './MapLibreViewState';
export type { MapLibreConfig } from './MapLibreProvider';
export { ZoomAltitudeConverter } from './zoom/ZoomAltitudeConverter';

// MapLibre GL JS v6 ships ESM-only and loads its Web Worker from a real URL, which
// no bundler can resolve on its own (see workerBootstrap.ts). The worker of the
// installed maplibre-gl is found and registered automatically when the first map
// is created, so no setup is required, and the worker always matches the version
// the app installed.
//
// This override remains for consumers who would rather serve the worker from their
// own URL. Call it before creating the first map; once set, the lookup is skipped.
export { setWorkerUrl as setMapLibreWorkerUrl } from 'maplibre-gl';
