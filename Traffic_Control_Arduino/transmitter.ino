#include <RH_ASK.h>
#include <SPI.h>

RH_ASK rf_driver(2000, 11, 12);

void setup()
{
  Serial.begin(9600);

  if (!rf_driver.init())
  {
    Serial.println("RF INIT FAILED");
  }
  else
  {
    Serial.println("RF TRANSMITTER READY");
  }
}

void loop()
{
  const char *msg = "AMBULANCE";

  rf_driver.send((uint8_t *)msg, strlen(msg));

  rf_driver.waitPacketSent();

  Serial.println("SIGNAL SENT");

  delay(1000);
}