# Plan - Integration process

## Händelse

Användaren skall välja en stad utifrån en fördefinerad lista. Vid ett val kommer ngn form av event inträffa, input/change... (här kan man faktiskt lägga till ngn text eller likandande)

När sedan användaren klickar på knappen "Hämtar Väder" kommer ngt click event....

## Hämtning

Någon form av api anropning ske. Under själva anropet måste rätt parametrar skickas med och vädret data hämtas. Kanske även ha ngn form av status på hämtningen. Om ny stad väljs, så skall det senaste valet var det som väljs. Om inget går fel så...

## Uppdatering

Visa väder info baserat på anropet. Sedan skall en rätt rekommenderas baserat detta och visas upp.

## Test utfall

Offline - Visade - Något gick fel: Kunde inte nå servern. Kontrollera din anslutning
GPRS- Svårt att hinna byta, men den senaste vinner. T.ex om jag valde Kiruna
Status Under Hämtning - Visas Laddar.... Bra återkoppling till användare så den får live feedbak.
