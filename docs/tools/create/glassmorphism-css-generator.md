# Glassmorphism CSS Generator (backdrop-filter, Tailwind)

**Names in other languages**  
Français: Générateur CSS glassmorphism (backdrop-filter, Tailwind)  
Español: Generador CSS glassmorphism (backdrop-filter, Tailwind)  
Deutsch: Glassmorphism-CSS-Generator (backdrop-filter, Tailwind)  
Português: Gerador CSS glassmorphism (backdrop-filter, Tailwind)  
Italiano: Generatore CSS glassmorphism con backdrop-filter

## What it does

Create a frosted glass effect: blur, transparency, saturation, border and shadow, with live gradient preview and copy-ready CSS or Tailwind code.

Glassmorphism combines a semi-transparent background, a blur of what lies behind with backdrop-filter: blur(), and a thin light border. A common setup: 10 to 20 px blur, white background at 15-30% opacity, 120 to 180% saturation. Add -webkit-backdrop-filter for Safari.

## How to use it

1. Open the tool: [Glassmorphism CSS Generator (backdrop-filter, Tailwind)](https://kristools.com/calculator/glassmorphism-css-generator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

A card with 25% white opacity and a 16 px blur over a purple-pink gradient keeps white text legible if the background is dark enough; on a light background, switch to dark text or raise the opacity.

## Common questions

**How do I create a glassmorphism effect in CSS?**  
Combine a semi-transparent background (rgba(255,255,255,0.25)), backdrop-filter: blur(16px) and a 1 px border at 30% opacity. Without a coloured background or image behind the element, the effect stays invisible.

**Why does backdrop-filter not work on Safari?**  
Older Safari versions require the -webkit-backdrop-filter prefix. The generator outputs both declarations; the element also needs a partly transparent background for the blur to show.

**Is glassmorphism accessible?**  
Only if text contrast reaches 4.5:1 (WCAG) whatever the backdrop. Raise the background opacity or blur, and test with the real backdrop.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Music, photo and design](https://kristools.com/category/creative)

- English: https://kristools.com/calculator/glassmorphism-css-generator
- Français: https://kristools.com/fr/calculator/generateur-css-glassmorphism
- Español: https://kristools.com/es/calculator/generador-css-glassmorphism
- Deutsch: https://kristools.com/de/calculator/glassmorphism-css-generator
- Português: https://kristools.com/pt/calculator/gerador-css-glassmorphism
- Italiano: https://kristools.com/it/calculator/generatore-css-glassmorphism

[Back to the catalog](../../../catalog/create.md)
