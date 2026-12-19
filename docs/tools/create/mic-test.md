# Mic test: input level, waveform and local recording

**Names in other languages**  
Français: Test micro : niveau, forme d'onde et enregistrement local  
Español: Probar micrófono: nivel, forma de onda y grabación local  
Deutsch: Mikrofon testen: Pegel, Wellenform und lokale Aufnahme  
Português: Testar microfone: nível, forma de onda e gravação local  
Italiano: Test microfono: livello, forma d'onda e registrazione locale

## What it does

Test your mic in the browser: choose the input, see the dBFS level and waveform, record a clip to play back and read the real settings. Nothing is sent.

The test opens your microphone, shows its level in dBFS, draws the waveform and records up to 60 seconds for playback. 0 dBFS is full scale: above it, sound clips. The level is 20 × log10(amplitude), both as RMS and as peak.

## How to use it

1. Open the tool: [Mic test: input level, waveform and local recording](https://kristools.com/calculator/mic-test). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

A pure tone with amplitude 0.5 gives a peak of 20 × log10(0.5) = −6.0 dBFS and an RMS level of 20 × log10(0.5 ÷ √2) = −9.0 dBFS.

## Common questions

**How do I test my mic on a PC or phone?**  
Turn the mic on, allow it, then speak: the meter should rise and the waveform move. Keep the peak below 0 dBFS, since sound clips at 0 dBFS. Record a few seconds and play them back to judge how it sounds.

**Why is my mic not working in the browser?**  
Four causes come up: permission was denied (NotAllowedError), no microphone was found (NotFoundError), another app is using it (NotReadableError) or the page is not on https. The tool shows the cause and what to do.

**What format is the recording in?**  
The browser decides: the tool takes the first format it accepts among WebM/Opus, Ogg/Opus, MP4 and WebM and shows it under the player. Recordings last at most 60 seconds and download in that format.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Music, photo and design](https://kristools.com/category/creative)

- English: https://kristools.com/calculator/mic-test
- Français: https://kristools.com/fr/calculator/test-micro
- Español: https://kristools.com/es/calculator/probar-microfono
- Deutsch: https://kristools.com/de/calculator/mikrofon-testen
- Português: https://kristools.com/pt/calculator/testar-microfone
- Italiano: https://kristools.com/it/calculator/test-microfono

[Back to the catalog](../../../catalog/create.md)
