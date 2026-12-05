# Integration notes — WeatherGuard v3

**Date:** 5 December 2026

## Provider and source

The adapter uses `https://api.data.gov.my/weather/forecast` and `/weather/warning`, which the official Malaysia Open API documentation attributes to MET Malaysia, documents as a 7-day area forecast and active weather warning feed, and licenses CC BY 4.0. The forecast schema lists date, named location, morning/afternoon/night/summary wording and min/max Celsius. The warning schema lists issue and validity timestamps plus English and Bahasa Melayu text/instructions. The documentation states forecasts update daily and warnings update as needed. [Official weather API documentation](https://developer.data.gov.my/realtime-api/weather)

The current adapter uses a 5-second configured timeout (connection timeout capped at 2 seconds), 15-minute forecast cache and 2-minute warning cache by default. It records retrieval time. It retries one 429/5xx response only when the numeric `Retry-After` is at most one second (or uses a 200 ms default); longer or non-numeric retry hints fail promptly. It uses cached responses after fetch/schema failure and marks them stale. Live endpoint response behavior and rate limits were not verified in this run because outbound DNS is unavailable. Do not interpret provider-mock tests as live feed verification.

## Matching and display

- Forecast area selection is manual in caller WeatherGuard.
- Incident context uses an exact manual name match only when coordinates were not supplied.
- Coordinates take precedence and are not reverse geocoded because the documented forecast response contains no coordinates.
- Warnings are displayed as feed items. Applicability to a caller's location is unverified; no flood polygon or warning-zone match is inferred.
- Caller interface labels are localized in English, Bahasa Melayu, Mandarin and Tamil. Official source content is shown in English, or official Bahasa Melayu when the UI is in Malay. Mandarin/Tamil warning translations are deferred rather than invented.
- No warning listed is not a safety assessment. Forecast rain wording is not a flood prediction.

## Failure behavior

Forecast and warning endpoints are requested independently by the caller. Dispatcher incident context now retains one feed when the other raises `ProviderUnavailable`, marks status `partial`, and adds an explicit limitation. Both unavailable yields `unavailable`. Weather failure does not participate in report creation.

## Not integrated

Live observations, radar, rainfall accumulations, river levels, flood-risk scores, geospatial warning coverage, auto-translated warnings, official responder integrations and paid services remain absent. The endpoint listed in older changelog material as flood-warning is not used because a supported schema and applicability method were not established.
