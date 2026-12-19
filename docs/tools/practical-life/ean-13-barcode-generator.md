# Free EAN-13 Barcode Generator: Check Digit, SVG, PNG

**Names in other languages**  
Français: Générateur code barre EAN 13 gratuit : clé, SVG, PNG  
Español: Generador de código de barras EAN-13 gratis: dígito, SVG  
Deutsch: EAN-13 Barcode-Generator kostenlos: Prüfziffer, SVG, PNG  
Português: Gerador de código de barras EAN 13 grátis: SVG e PNG  
Italiano: Generatore codice a barre EAN 13 gratis: SVG e PNG

## What it does

Generate an EAN-13 or UPC-A barcode, compute the check digit (e.g. 400638133393 → 1), validate a code and download it as SVG or PNG.

The check digit of an EAN-13 or UPC-A starts from the rightmost digit of the code body: weight 3, then 1, 3, 1… moving left. Add the products; the check digit is what brings the total up to the next multiple of ten. For 400638133393 the sum is 89 and the check digit is 1. For a case, the GTIN-14 (DUN-14) takes the EAN-13 without its check digit, puts an indicator digit in front and gets a new check digit: 7541234999997 gives 17541234999994 with indicator 1.

## How to use it

1. Open the tool: [Free EAN-13 Barcode Generator: Check Digit, SVG, PNG](https://kristools.com/calculator/ean-13-barcode-generator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

- Weight 3: 0, 6, 8, 3, 3, 3, so 23 × 3 = 69.
- Weight 1: 4, 0, 3, 1, 3, 9, so 20.
- S = 89, S mod 10 = 9, check digit = 10 − 9 = **1**: full code 4006381333931.

## Common questions

**How do I calculate the check digit of an EAN-13?**  
Multiply the first 12 digits by 1, 3, 1, 3… from left to right, add them up, then take the amount needed to reach the next multiple of ten. For 400638133393: sum 89, check digit 1.

**What is the difference between EAN-13 and UPC-A?**  
EAN-13 has 13 digits (Europe, worldwide); UPC-A has 12 (US, Canada). A UPC-A is an EAN-13 with a leading 0, so both are read by the same scanners.

**Can I use this barcode to sell my products?**  
For internal use (stock, labels), yes. To sell in stores or on Amazon, the prefix must be assigned to you by GS1: a made-up number may be rejected or clash with another product.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/ean-13-barcode-generator
- Français: https://kristools.com/fr/calculator/generateur-code-barre-ean-13
- Español: https://kristools.com/es/calculator/codigo-de-barras-ean-13
- Deutsch: https://kristools.com/de/calculator/ean-13-barcode-generator
- Português: https://kristools.com/pt/calculator/gerador-de-codigo-de-barras-ean-13
- Italiano: https://kristools.com/it/calculator/generatore-codice-a-barre-ean-13

[Back to the catalog](../../../catalog/practical-life.md)
