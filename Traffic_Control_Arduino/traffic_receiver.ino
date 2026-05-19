#include <RH_ASK.h>
#include <SPI.h>

RH_ASK rf_driver;

int redPin = 4;
int yellowPin = 5;
int greenPin = 6;

void setup()
{
  Serial.begin(9600);

  pinMode(redPin, OUTPUT);
  pinMode(yellowPin, OUTPUT);
  pinMode(greenPin, OUTPUT);

  // NORMAL SIGNAL
  digitalWrite(redPin, HIGH);
  digitalWrite(yellowPin, LOW);
  digitalWrite(greenPin, LOW);

  if (!rf_driver.init())
  {
    Serial.println("RF Receiver Init Failed");
  }

  Serial.println("Receiver Started");
}

void loop()
{
  uint8_t buf[20];
  uint8_t buflen = sizeof(buf);

  if (rf_driver.recv(buf, &buflen))
  {
    buf[buflen] = '\0';

    String msg = String((char*)buf);

    Serial.print("Received: ");
    Serial.println(msg);

    if (msg.indexOf("AMBULANCE") >= 0)
    {
      Serial.println("GREEN SIGNAL ON");

      // RED OFF
      digitalWrite(redPin, LOW);

      // GREEN ON
      digitalWrite(greenPin, HIGH);

      delay(5000);

      // BACK TO NORMAL
      digitalWrite(greenPin, LOW);
      digitalWrite(redPin, HIGH);
    }
  }
}