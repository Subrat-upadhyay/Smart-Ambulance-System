#include <WiFi.h>
#include <HTTPClient.h>
#include <TinyGPS++.h>
#include <HardwareSerial.h>

const char* ssid = "GALGOTIAS-ARUBA";
const char* password = "1234567@";

String firebaseURL =
"https://smartambulance-8a25b-default-rtdb.asia-southeast1.firebasedatabase.app/.json";

TinyGPSPlus gps;

HardwareSerial gpsSerial(2);

int pulsePin = 34;

void setup() {

  Serial.begin(115200);

  gpsSerial.begin(9600, SERIAL_8N1, 16, 17);

  WiFi.begin(ssid, password);

  Serial.print("Connecting to WiFi");

  while (WiFi.status() != WL_CONNECTED) {

    delay(500);
    Serial.print(".");
  }

  Serial.println("\nWiFi Connected");
}

void loop() {

  while (gpsSerial.available() > 0) {

    gps.encode(gpsSerial.read());
  }

  int pulseValue = analogRead(pulsePin);

  float temperature = 36.5;

  float latitude = 0.0;
  float longitude = 0.0;

  ///if (gps.location.isValid()) {

   // latitude = gps.location.lat();
   // longitude = gps.location.lng();
  //}

// DEMO LANG,LONG
  latitude = 28.478159;
longitude = 77.498872;

  Serial.print("Pulse: ");
  Serial.println(pulseValue);

  Serial.print("Temperature: ");
  Serial.println(temperature);

  Serial.print("Latitude: ");
  Serial.println(latitude, 6);

  Serial.print("Longitude: ");
  Serial.println(longitude, 6);

  if (WiFi.status() == WL_CONNECTED) {

    HTTPClient http;

    http.begin(firebaseURL);

    http.addHeader("Content-Type", "application/json");

    String data =
    "{\"heartRate\":" + String(pulseValue) +
    ",\"temperature\":" + String(temperature) +
    ",\"latitude\":" + String(latitude, 6) +
    ",\"longitude\":" + String(longitude, 6) + "}";

    int response = http.PUT(data);

    Serial.print("Response: ");
    Serial.println(response);

    http.end();
  }

  Serial.println("------------------------");

  delay(5000);
}