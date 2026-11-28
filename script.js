

const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

const statusText = document.getElementById("status");
const latitudeText = document.getElementById("latitude");
const longitudeText = document.getElementById("longitude");
const updatedText = document.getElementById("updated");

let watchId = null;
let map = null;
let marker = null;
let accuracyCircle = null;

// Initialize interactive map
function initializeMap(lat, lon, accuracy) {

  if (!map) {
    map = L.map("map").setView([lat, lon], 16);

    L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: "&copy; OpenStreetMap contributors"
      }
    ).addTo(map);

    marker = L.marker([lat, lon])
      .addTo(map)
      .bindPopup("Your current location");

    accuracyCircle = L.circle([lat, lon], {
      radius: accuracy,
      color: "#38bdf8",
      fillOpacity: 0.15
    }).addTo(map);

  } else {
    marker.setLatLng([lat, lon]);

    accuracyCircle.setLatLng([lat, lon]);
    accuracyCircle.setRadius(accuracy);

    map.panTo([lat, lon]);
  }

  setTimeout(() => map.invalidateSize(), 100);
}

// Start GPS
startBtn.addEventListener("click", () => {

  if (!navigator.geolocation) {
    statusText.textContent = "GPS is not supported.";
    return;
  }

  if (!window.isSecureContext) {
    statusText.textContent = "Please use HTTPS.";
    return;
  }

  if (watchId !== null) return;

  statusText.textContent = "Requesting GPS permission...";

  watchId = navigator.geolocation.watchPosition(

    (position) => {

      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const accuracy = position.coords.accuracy;

      latitudeText.textContent = lat.toFixed(6);
      longitudeText.textContent = lon.toFixed(6);

      updatedText.textContent =
        new Date().toLocaleTimeString();

      statusText.textContent = "GPS is active";

      initializeMap(lat, lon, accuracy);

    },

    (error) => {

      statusText.textContent =
        "GPS error: " + error.message;

      navigator.geolocation.clearWatch(watchId);
      watchId = null;

    },

    {
      enableHighAccuracy: true,
      maximumAge: 5000,
      timeout: 15000
    }
  );

});

// Stop GPS
stopBtn.addEventListener("click", () => {

  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }

  statusText.textContent = "GPS sharing is OFF";

});
