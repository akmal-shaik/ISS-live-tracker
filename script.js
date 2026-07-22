const API_URL = "https://api.wheretheiss.at/v1/satellites/25544";
const MAX_TRAIL_POINTS = 50;

let lastSuccessfulUpdate = null;

async function getISSPosition() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        const latitude = data.latitude;
        const longitude = data.longitude;
        const altitude = data.altitude;
        const velocity = data.velocity;

        document.getElementById("latitude").textContent = latitude.toFixed(4);
        document.getElementById("longitude").textContent = longitude.toFixed(4);
        document.getElementById("altitude").textContent = altitude.toFixed(1);
        document.getElementById("velocity").textContent = velocity.toFixed(0);
        document.getElementById("updated").textContent = new Date().toLocaleTimeString();

        // Successful API connection
        lastSuccessfulUpdate = Date.now();

        const status = document.getElementById("status");

        status.className = "status live";

        document.getElementById("status-text").textContent =  "LIVE";

        // Convert latitude/longitude into map position
        const x = ((longitude + 180) / 360) * 100;
        const y = ((90 - latitude) / 180) * 100;

        // Add trail
        addTrailPoint(x, y);

        // Move ISS
        const issMarker = document.getElementById("iss-marker");

        issMarker.style.left = `${x}%`;
        issMarker.style.top = `${y}%`;

    } catch (error) {

        console.error(
            "Failed to fetch ISS position:",
            error
        );

        const status = document.getElementById("status");

        status.className = "status offline";

        document.getElementById("status-text").textContent = "RECONNECTING";
    }
}

function addTrailPoint(x, y) {

    const map = document.getElementById("map");
    const newPoint = document.createElement("div");

    newPoint.className = "trail-point";
    newPoint.style.left = `${x}%`;
    newPoint.style.top = `${y}%`;

    map.appendChild(newPoint);

    let points = map.querySelectorAll(".trail-point");

    if (points.length > MAX_TRAIL_POINTS) {
        points[0].remove();
    }

    points = map.querySelectorAll(".trail-point");

    // Older trail points fade
    points.forEach((trailPoint, index) => {

        const opacity = 0.1 + 0.9 * ((index + 1) / points.length);

        trailPoint.style.opacity = opacity;
    });
}

getISSPosition();

setInterval(getISSPosition, 5000);

// Check whether our data has become stale
setInterval(() => {

    if (
        lastSuccessfulUpdate &&
        Date.now() - lastSuccessfulUpdate > 10000
    ) {

        const status = document.getElementById("status");

        status.className = "status connecting";

        document.getElementById("status-text").textContent = "DATA STALE";
    }

}, 1000);

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");

// Load saved theme, otherwise default to dark
const savedTheme =
    localStorage.getItem("iss-theme") || "dark";

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {

    const currentTheme = document.documentElement.dataset.theme;

    const newTheme = currentTheme === "dark"
                        ? "light"
                        : "dark";

    applyTheme(newTheme);

    localStorage.setItem(
        "iss-theme",
        newTheme
    );
});

function applyTheme(theme) {

    document.documentElement.dataset.theme = theme;

    if (theme === "dark") {

        themeIcon.textContent = "☀️";
        themeLabel.textContent = "LIGHT";

    } else {

        themeIcon.textContent = "🌙";
        themeLabel.textContent = "DARK";

    }
}