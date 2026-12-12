// Native-safe entry point: only the plain-data view state and design types, with no static
// import of `maplibre-gl` (the web-only MapLibre GL JS renderer). The root barrel pulls in
// `MapLibreProvider` and re-exports `setWorkerUrl` from `maplibre-gl` itself -- fine for
// bundlers targeting a browser, but Metro/Hermes evaluates that eagerly and `maplibre-gl`
// needs browser globals (Worker, HTMLCanvasElement) that do not exist in React Native.
// react-for-maplibre's `./state` (used by reactnative-for-maplibre) re-exports from here.
export { MapLibreDesign, type MapLibreMapDesignType } from './MapLibreDesign';
export {
  MapLibreViewState,
  type MapLibreViewStateInterface,
  type MapLibreViewStateParams,
} from './MapLibreViewState';
