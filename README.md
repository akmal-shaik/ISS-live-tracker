# 🛰️ ISS Live Tracker

A real-time web application that tracks the International Space Station using live orbital telemetry and maps its position onto an interactive world display.

![ISS Live Tracker](assets/demo.png)

## Overview

ISS Live Tracker fetches the current position of the International Space Station from a live API and converts its geographic latitude and longitude into screen coordinates on an equirectangular world map.

The application continuously polls for new telemetry, updates the ISS position, visualises its recent trajectory, and detects stale or unavailable data.

## Features

- Live ISS latitude and longitude
- Real-time altitude and orbital velocity
- Automatic API polling
- Latitude/longitude → screen coordinate mapping
- Fading orbital trail
- Live / stale / reconnecting connection states
- Automatic recovery from API failures
- Dark and light themes
- Theme preference stored locally
- Responsive mission-control inspired interface

## How It Works

The application follows a simple data pipeline:

```text
ISS API
   ↓
HTTP Fetch
   ↓
JSON Telemetry
   ↓
Latitude / Longitude
   ↓
Coordinate Transformation
   ↓
World Map Position
   ↓
Live ISS Marker + Trail
```

For the equirectangular world map, geographic coordinates are converted into percentages across the image using:

```javascript
const x = ((longitude + 180) / 360) * 100;
const y = ((90 - latitude) / 180) * 100;
```

This maps:

- longitude `-180° → +180°` across the width of the map
- latitude `+90° → -90°` across the height of the map

The resulting percentages are then used to position the ISS marker directly on the map.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Fetch API
- Where The ISS At? API
- GitHub Pages

No frontend frameworks or mapping libraries are used.

## Reliability

Because the tracker depends on live external data, API requests may occasionally fail.

The application handles this by:

- catching failed requests
- keeping the last valid telemetry visible
- detecting stale data
- displaying connection state
- automatically attempting subsequent requests

## Running Locally

Clone the repository:

```bash
git clone https://github.com/akmal-shaik/ISS-live-tracker.git
```

Open:

```text
index.html
```

in a modern web browser.

## Project Status

**Complete — v1.0**

Core tracking, telemetry visualisation, failure handling, responsive UI and theme switching are implemented.

---

Built as a lightweight project exploring live APIs, asynchronous JavaScript, geographic coordinate mapping and frontend data visualisation.