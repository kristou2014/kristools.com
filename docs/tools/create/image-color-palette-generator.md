# Image Color Palette Generator: Extract Colors (HEX, RGB)

**Names in other languages**  
Français: Extraire les couleurs d'une image : palette HEX, RGB, HSL  
Español: Extraer colores de una imagen: paleta HEX, RGB y HSL  
Deutsch: Farben aus Bild extrahieren: Palette in HEX, RGB, HSL  
Português: Extrair cores de uma imagem: paleta HEX, RGB, HSL  
Italiano: Estrarre i colori da un'immagine: palette HEX, RGB, HSL

## What it does

Upload an image and get its 5 to 10 dominant colours with percentages in HEX, RGB and HSL, exported as CSS, Tailwind or JSON. Nothing leaves your browser.

To extract the dominant colours of an image, it is shrunk, its pixels are read and then grouped by median cut: the most populated group of pixels is sorted along its widest channel (red, green or blue), split at the median pixel, and each group is averaged into one colour. The tool returns 5 to 10 colours with their percentage.

## How to use it

1. Open the tool: [Image Color Palette Generator: Extract Colors (HEX, RGB)](https://kristools.com/calculator/image-color-palette-generator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

An image made of 50 red pixels, 30 blue pixels and 20 transparent ones gives two colours: **#ff0000 at 62.5%** and **#0000ff at 37.5%**, the transparent pixels not being counted.

## Common questions

**How do I extract colours from an image?**  
Upload the image to the tool: it is shrunk then analysed with median cut, which returns 5 to 10 dominant colours with their percentage. Copy them as HEX, RGB or HSL.

**Is my image uploaded to a server?**  
No. Your browser reads and analyses the image through a canvas, with no network request at all. It is gone from memory as soon as you close the page.

**How do I get the HEX code of a colour in a photo?**  
Run the analysis, then copy the HEX value of the shade you want, for example #3a7bd5. For the exact colour of one pixel, use an eyedropper instead; here each colour is the average of a group of pixels.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Music, photo and design](https://kristools.com/category/creative)

- English: https://kristools.com/calculator/image-color-palette-generator
- Français: https://kristools.com/fr/calculator/extraire-les-couleurs-une-image
- Español: https://kristools.com/es/calculator/extraer-colores-de-una-imagen
- Deutsch: https://kristools.com/de/calculator/farben-aus-bild-extrahieren
- Português: https://kristools.com/pt/calculator/extrair-cores-de-uma-imagem
- Italiano: https://kristools.com/it/calculator/estrarre-i-colori-da-un-immagine

[Back to the catalog](../../../catalog/create.md)
