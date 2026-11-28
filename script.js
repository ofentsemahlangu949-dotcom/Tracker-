
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

const statusText = document.getElementById("status");
const latitudeText = document.getElementById("latitude");
const longitudeText = document.getElementById("longitude");
const updatedText = document.getElementById("updated");
const map = document.getElementById("map");

let watchId = null;

startBtn.addEventListener("click", () => {
  if (!navigator.geolocation) {
    statusText.textContent = "GPS is not supported.";
    return;
  }

  if (!window.isSecureContext) {
    statusText.textContent = "Please open the HTTPS website.";
    return;
  }

  if (watchId !== null) return;

  statusText.textContent = "Requesting location permission...";

  watchId = navigator.geolocation.watchPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      latitudeText.textContent = lat.toFixed(6);
      longitudeText.textContent = lon.toFixed(6);

      updatedText.textContent =
        new Date().toLocaleTimeString();

      statusText.textContent = "Location sharing is ON";

      map.innerHTML = `
        <a
          href="https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}"
          target="_blank"
          rel="noopener noreferrer"
          style="color:#38bdf8"
        >
          Open my location on the map
        </a>
      `;
    },
    (error) => {
      statusText.textContent =
        "Location error: " + error.message;

      watchId = null;
    },
    {
      enableHighAccuracy: true,
      maximumAge: 5000,
      timeout: 15000
    }
  );
});

stopBtn.addEventListener("click", () => {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }

  statusText.textContent = "Location sharing is OFF";
  map.textContent = "Location sharing stopped.";
});
