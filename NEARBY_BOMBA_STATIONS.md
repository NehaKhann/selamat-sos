# Nearby Bomba Stations

## Feature

The caller form shows a schematic Bomba station figure for presentations. Its station markers and incident point are fictional and have no geographic meaning. It works without GPS, network access, or station data. It is not a map and must not be used for navigation or dispatch.

The figure is drawn locally in the interface and translated in English, Bahasa Melayu, Chinese, and Tamil. It does not retrieve or imply real station locations.

## Data sources

- [Bomba: Address and Location Map](https://www.bomba.gov.my/en/contact-us/address-and-location-map)
- [PLANMalaysia SCHARMS: Bomba station location layer](https://scharms.planmalaysia.gov.my/arcgis/rest/services/SCHARMS/DataLuar/MapServer/1)

The SCHARMS layer provides station names, state, latitude, longitude, year, category, and type. The app filters for `BBP` (Balai Bomba dan Penyelamat) records and excludes `PBS` (volunteer fire brigades). The Bomba map is linked in the app; its contents could not be independently read during implementation.

## Distance and safety notes

The diagram is illustrative only. This prototype does not dispatch responders. For a real emergency, call 999 yourself.

## Verification

- `git diff --check`: passed.
- Locale JSON parsing: passed.
- `npm run lint`: could not run because frontend dependencies are not installed (`eslint` unavailable).
- `npm run build`: could not run because frontend dependencies are not installed (`tsc` unavailable).
- The Vite production build was attempted after this change but failed because the sandbox could not access the parent directory while loading `vite.config.ts`; this is not evidence of an application compile error.

The audit addendum is recorded in [REQUIREMENTS_AUDIT.md](REQUIREMENTS_AUDIT.md).
