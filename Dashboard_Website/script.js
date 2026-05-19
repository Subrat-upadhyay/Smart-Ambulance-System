// FIREBASE CONFIG

// FIREBASE CONFIG

const firebaseConfig = {

 apiKey: "AIzaSyCFAiS_cHQDjCv8lNmHDMPwSibcFqoFo5w",
  authDomain: "smartambulance-8a25b.firebaseapp.com",
  databaseURL: "https://smartambulance-8a25b-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "smartambulance-8a25b",
  storageBucket: "smartambulance-8a25b.firebasestorage.app",
  messagingSenderId: "1061689958766",
  appId: "1:1061689958766:web:7b4369bd801256c61aa17f",
  measurementId: "G-V6N7W13PR5"
};


// INITIALIZE FIREBASE

firebase.initializeApp(firebaseConfig);

const db = firebase.database();


// MAP

const map = L.map('map').setView(
  [28.478123, 77.498611],
  15
);

L.tileLayer(
'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
{
  attribution: 'OpenStreetMap'
}
).addTo(map);


// AMBULANCE ICON

const ambulanceIcon = L.icon({

  iconUrl:
'https://cdn-icons-png.flaticon.com/512/2966/2966487.png',

  iconSize: [50, 50]
});


// MARKER

const marker = L.marker(
  [28.478123, 77.498611],
  { icon: ambulanceIcon }
).addTo(map);


// ROUTE LINE

const routeLine = L.polyline([], {

  color: 'cyan',

  weight: 5

}).addTo(map);

let routePoints = [];


// HOSPITALS

const hospitals = [

  {
    name: "Apollo Hospital",
    lat: 28.4595,
    lng: 77.0266
  },

  {
    name: "Fortis Hospital",
    lat: 28.5672,
    lng: 77.2100
  },

  {
    name: "Max Hospital",
    lat: 28.5355,
    lng: 77.3910
  }

];


// DISTANCE FUNCTION

function calculateDistance(
lat1,
lon1,
lat2,
lon2
)
{
  const R = 6371;

  const dLat =
  (lat2 - lat1) * Math.PI / 180;

  const dLon =
  (lon2 - lon1) * Math.PI / 180;

  const a =

  Math.sin(dLat / 2)
  *
  Math.sin(dLat / 2)

  +

  Math.cos(lat1 * Math.PI / 180)

  *

  Math.cos(lat2 * Math.PI / 180)

  *

  Math.sin(dLon / 2)

  *

  Math.sin(dLon / 2);

  const c =
  2 * Math.atan2(
  Math.sqrt(a),
  Math.sqrt(1 - a)
  );

  return R * c;
}


// GRAPH

const ctx =
document.getElementById(
"heartChart"
);

const heartChart =
new Chart(ctx, {

  type: 'line',

  data: {

    labels: [],

    datasets: [{

      label: 'Heart Rate',

      data: [],

      borderColor: 'cyan',

      borderWidth: 3,

      tension: 0.3
    }]
  },

  options: {

    responsive: true
  }
});


// REALTIME DATABASE

db.ref("/").on("value", (snapshot) => {

  const data = snapshot.val();

  if (!data) return;

  const heartRate =
  data.heartRate;

  const temperature =
  data.temperature;

  const latitude =
  data.latitude;

  const longitude =
  data.longitude;


  // UPDATE VALUES

  document.getElementById(
  "heartRate"
  ).innerText = heartRate;

  document.getElementById(
  "temperature"
  ).innerText =
  temperature + " °C";


  // ALERT SYSTEM

  const statusBox =
  document.getElementById(
  "statusBox"
  );

  const alarm =
  document.getElementById(
  "alarm"
  );

  if (heartRate > 2200)
  {
    statusBox.innerText =
    "🚨 CRITICAL CONDITION";

    statusBox.style.background =
    "red";

    alarm.play();
  }

  else
  {
    statusBox.innerText =
    "✅ NORMAL CONDITION";

    statusBox.style.background =
    "green";
  }


  // MAP MOVEMENT

  marker.setLatLng(
  [latitude, longitude]
  );

  map.setView(
  [latitude, longitude],
  15
  );


  // ROUTE LINE

  routePoints.push(
  [latitude, longitude]
  );

  routeLine.setLatLngs(
  routePoints
  );


  // NEAREST HOSPITAL

  let nearestHospital = "";

  let minDistance = 999999;

  hospitals.forEach((hospital) => {

    const distance =
    calculateDistance(

      latitude,
      longitude,

      hospital.lat,
      hospital.lng

    );

    if (distance < minDistance)
    {
      minDistance = distance;

      nearestHospital =
      hospital.name;
    }
  });


  document.getElementById(
  "hospital"
  ).innerText =
  nearestHospital;


  // ETA

  const speed = 40;

  const eta =
  (minDistance / speed) * 60;

  document.getElementById(
  "eta"
  ).innerText =
  eta.toFixed(1) + " mins";


  // LIVE GRAPH

  const currentTime =
  new Date()
  .toLocaleTimeString();

  heartChart.data.labels.push(
  currentTime
  );

  heartChart.data.datasets[0]
  .data.push(heartRate);

  if (
  heartChart.data.labels.length > 10
  )
  {
    heartChart.data.labels.shift();

    heartChart.data.datasets[0]
    .data.shift();
  }

  heartChart.update();

});