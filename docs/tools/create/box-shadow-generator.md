# Smooth Box Shadow Generator (Layered CSS Shadows)

**Names in other languages**  
Français: Générateur d'ombre CSS douce (box-shadow multicouche)  
Español: Generador de sombras CSS suaves (box-shadow en capas)  
Deutsch: Box-Shadow-Generator: weiche, mehrschichtige CSS-Schatten  
Português: Gerador de sombra CSS suave (box-shadow em camadas)  
Italiano: Generatore ombra CSS morbida (box-shadow multistrato)

## What it does

Build realistic layered CSS box-shadows with curve, blur and opacity controls, live light/dark preview and copy-ready CSS or Tailwind code.

A single CSS shadow looks flat and harsh. Stacking 3 to 8 shadows whose offset and blur grow along a curve mimics how real light diffuses. Each layer carries a fraction of the total opacity.

## How to use it

1. Open the tool: [Smooth Box Shadow Generator (Layered CSS Shadows)](https://kristools.com/calculator/box-shadow-generator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

5 layers, distance 32 px, blur 64 px, opacity 40%, ease-out curve: the offsets are 12, 20, 27, 31 and 32 px, the blurs 23, 41, 54, 61 and 64 px, and each layer has an opacity of 0.08.

- **Linear**: even progression.
- **Ease-in**: tight shadow near the card, diffuse farther out.
- **Ease-out**: wide shadow from the first layers.

## Common questions

**How do I make a smooth, realistic CSS shadow?**  
Stack 4 to 6 box-shadows whose offset and blur roughly double with each layer, using a low opacity (0.04 to 0.1 per layer). The total opacity stays around 0.2 to 0.4.

**How many shadow layers should I use?**  
3 to 6 layers are enough in most cases. Beyond 8, the visual gain is almost nil and rendering costs more on mobile.

**How do I use this shadow with Tailwind CSS?**  
Use the arbitrary value syntax shadow-[…] with every space replaced by an underscore (_). The generator outputs the class ready to paste into your HTML.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Music, photo and design](https://kristools.com/category/creative)

- English: https://kristools.com/calculator/box-shadow-generator
- Français: https://kristools.com/fr/calculator/generateur-ombre-css
- Español: https://kristools.com/es/calculator/generador-de-sombras-css
- Deutsch: https://kristools.com/de/calculator/box-shadow-generator
- Português: https://kristools.com/pt/calculator/gerador-de-sombra-css
- Italiano: https://kristools.com/it/calculator/generatore-di-ombra-css

[Back to the catalog](../../../catalog/create.md)
