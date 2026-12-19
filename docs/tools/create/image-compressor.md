# Image compressor: target size in KB, resize in px or %

**Names in other languages**  
Français: Compresser une image : poids cible en Ko et taille en px  
Español: Comprimir imagen: peso objetivo en KB y cambio de tamaño  
Deutsch: Bild verkleinern: Zielgröße in KB, Pixel oder Prozent  
Português: Comprimir imagem: tamanho alvo em KB e redimensionar  
Italiano: Comprimere immagine: peso massimo in KB e ridimensionamento

## What it does

Shrink a photo under a size limit in KB and resize it in pixels or percent, as JPEG, WebP or PNG, right in your browser without uploading the file.

To make an image lighter, the tool re-encodes it as JPEG or WebP at a lower quality and can shrink its dimensions: halving the width and height divides the pixel count by four. In "Maximum size" mode it finds the highest quality that fits under the limit, such as 200 KB. Everything runs in your browser and no image is uploaded.

## How to use it

1. Open the tool: [Image compressor: target size in KB, resize in px or %](https://kristools.com/calculator/image-compressor). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

A 4,000 × 3,000 px photo must stay under 200 KB. In a 1,920 × 1,080 px box with the aspect ratio kept, the factor is min(1,920 ÷ 4,000; 1,080 ÷ 3,000) = 0.36, so the image comes out at 1,440 × 1,080 px: 1,555,200 pixels instead of 12,000,000 (13%). At 50% it would be 2,000 × 1,500 px. The tool counts 1 KB = 1,000 bytes, so 200 KB is 200,000 bytes or 195.3 KiB, and the limit also holds for a site that counts 1,024 bytes per KB.

## Common questions

**How do I get a photo under 200 KB?**  
Pick "Maximum size", enter 200 KB and choose JPEG or WebP. The tool finds the highest quality that fits under 200,000 bytes in at most 9 encodes and, if quality 5 is not enough, shrinks the dimensions. Scaling a 4,000 px wide photo down to 1,920 px first divides its pixels by 4.3, which leaves room for a higher quality at the same size.

**Why doesn't my PNG get smaller?**  
PNG is lossless, so the quality setting does not apply, and re-encoding a PNG can even produce a larger file. Reduce its dimensions (at 50% it keeps a quarter of its pixels) or convert it to WebP or JPEG. JPEG replaces transparency with white.

**How do I resize an image without distorting it?**  
Tick "Keep aspect ratio": the width and height you enter become a box the image fits inside. A 4,000 × 3,000 px photo in a 1,920 × 1,080 px box comes out at 1,440 × 1,080 px, because the smaller of the two factors (0.36) is used. Untick it to force exact dimensions.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Music, photo and design](https://kristools.com/category/creative)

- English: https://kristools.com/calculator/image-compressor
- Français: https://kristools.com/fr/calculator/compresser-image
- Español: https://kristools.com/es/calculator/comprimir-imagen
- Deutsch: https://kristools.com/de/calculator/bild-verkleinern
- Português: https://kristools.com/pt/calculator/comprimir-imagem
- Italiano: https://kristools.com/it/calculator/comprimere-immagine

[Back to the catalog](../../../catalog/create.md)
