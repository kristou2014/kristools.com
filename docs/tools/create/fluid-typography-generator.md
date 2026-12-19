# CSS clamp() Fluid Typography Generator

**Names in other languages**  
Français: Générateur de typographie fluide CSS clamp()  
Español: Generador de tipografía fluida con CSS clamp()  
Deutsch: CSS clamp() Generator für fluide Typografie  
Português: Gerador de tipografia fluida CSS clamp()  
Italiano: Generatore di tipografia fluida CSS clamp()

## What it does

Enter min and max font sizes and viewport widths to get a clamp() rule in rem and vw, with no media queries.

A fluid size grows in a straight line between two screen widths: slope = (max size − min size) ÷ (max viewport − min viewport), expressed in vw, plus a constant in rem. From 16 px at 375 px wide to 32 px at 1,440 px, the tool outputs clamp(1rem, 0.6479rem + 1.5023vw, 2rem).

## How to use it

1. Open the tool: [CSS clamp() Fluid Typography Generator](https://kristools.com/calculator/fluid-typography-generator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

Viewports 375 and 1,440 px, sizes 16 and 32 px: m = 16 ÷ 1,065 = 0.015023, i.e. 1.5023 vw; b = 16 − 0.015023 × 375 = 10.37 px, i.e. 0.6479 rem. Result: clamp(1rem, 0.6479rem + 1.5023vw, 2rem). At 768 px wide the font is 10.37 + 0.015023 × 768 = **21.90 px**; it stays at 16 px below 375 px and at 32 px above 1,440 px.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Music, photo and design](https://kristools.com/category/creative)

- English: https://kristools.com/calculator/fluid-typography-generator
- Français: https://kristools.com/fr/calculator/generateur-de-typographie-fluide
- Español: https://kristools.com/es/calculator/generador-de-tipografia-fluida
- Deutsch: https://kristools.com/de/calculator/css-clamp-generator
- Português: https://kristools.com/pt/calculator/gerador-de-tipografia-fluida
- Italiano: https://kristools.com/it/calculator/generatore-di-tipografia-fluida

[Back to the catalog](../../../catalog/create.md)
