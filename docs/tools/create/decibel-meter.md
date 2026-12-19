# Decibel meter: A-weighted sound level from your mic

**Names in other languages**  
Français: Sonomètre : niveau sonore en dB(A) avec le micro  
Español: Medidor de decibelios: nivel sonoro dB(A) con micrófono  
Deutsch: Dezibel messen per Mikrofon: Schallpegel in dB(A)  
Português: Medidor de decibéis: nível sonoro em dB(A) pelo microfone  
Italiano: Fonometro: livello sonoro in dB(A) con il microfono

## What it does

Measure sound level with your microphone: A-weighted dB, Fast or Slow response, maximum, Leq, a 60-second history and sourced exposure limits (WHO, NIOSH).

A sound level meter measures A-weighted sound pressure level in dB(A), which turns down low frequencies the way the ear does. Leq is the energy average over time: 30 s at 70 dB(A) followed by 30 s at 80 dB(A) gives 77.4 dB(A), not 75. Without calibration, a phone microphone only gives a relative level in dBFS.

## How to use it

1. Open the tool: [Decibel meter: A-weighted sound level from your mic](https://kristools.com/calculator/decibel-meter). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

A reference meter next to the phone reads 52.0 dB(A) while the tool shows −58.0 dBFS (A): enter an offset of 52 − (−58) = +110 dB. After an hour in a workshop, Leq is −16.0 dBFS (A), an estimated 94.0 dB(A). Under NIOSH (85 dB(A) over 8 hours, time halved every 3 dB), exposure should be limited to 8 h ÷ 2^((94 − 85) ÷ 3) = 1 hour a day.

## Common questions

**How many decibels is a normal conversation?**  
The NIDCD gives 60 to 70 dB(A) for normal conversation, 74 to 104 dB(A) in a movie theater and 94 to 110 dB(A) for concerts or headphones at full volume. These are real dB: with a phone you must enter a calibration offset before comparing.

**How many decibels is too loud?**  
According to the NIDCD, long or repeated exposure at or above 85 dB(A) can cause hearing loss, while 70 dB(A) or less is unlikely to, even over long periods. NIOSH recommends at most 85 dB(A) averaged over 8 hours and halves the time every 3 dB: 15 minutes a day at 100 dB(A).

**Can a phone measure decibels accurately?**  
No: its microphone is not calibrated, sensitivity varies between models and it clips at high levels. The tool therefore shows dBFS, relative to the microphone full scale. With an offset taken next to a reference meter, it gives an estimate in dB(A).

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Music, photo and design](https://kristools.com/category/creative)

- English: https://kristools.com/calculator/decibel-meter
- Français: https://kristools.com/fr/calculator/sonometre
- Español: https://kristools.com/es/calculator/medidor-de-decibelios
- Deutsch: https://kristools.com/de/calculator/dezibel-messen
- Português: https://kristools.com/pt/calculator/medidor-de-decibeis
- Italiano: https://kristools.com/it/calculator/fonometro

[Back to the catalog](../../../catalog/create.md)
