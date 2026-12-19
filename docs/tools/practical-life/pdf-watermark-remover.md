# PDF Watermark Remover (Visual Masking in Browser)

**Names in other languages**  
Français: Supprimer un filigrane PDF (masquage visuel)  
Español: Eliminar marca de agua PDF (enmascarado visual)  
Deutsch: PDF-Wasserzeichen entfernen (visuelle Abdeckung)  
Português: Remover marca d'água de PDF (ocultação visual)  
Italiano: Rimuovere filigrana da PDF (mascheramento visivo)

## What it does

Select the area on the preview: an opaque box covers it on every page, processed entirely in your browser.

The tool does not delete the watermark from the file: it draws an opaque rectangle in the background colour, or an image of your choice, over the area you selected on the preview, on every page. Processing happens in your browser, the PDF is not sent to any server, and the masked text is still there under the rectangle.

## How to use it

1. The first page is shown as a preview; you draw, move or resize a box over the element to hide.
2. The box coordinates are converted into PDF points (1 point = 1/72 inch) and applied at the same position, measured from the top of the page, on every page.
3. Automatic colour mode: for each page, the tool reads one pixel 5 points below and to the right of the box and fills the rectangle with that colour. Manual mode: a single colour, white by default. Image mode: a PNG or JPG stretched to the exact size of the box.
4. The file downloads as cleaned_ followed by the original name.

## Example

For a 10-page A4 PDF, the preview is rendered at 1,190 × 1,684 pixels (595 × 842 points at scale 2). A 200 × 60 pixel box around a logo becomes a 100 × 30 point rectangle, i.e. 35.3 × 10.6 mm, placed at the same spot on all 10 pages.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [Office and documents](https://kristools.com/category/office)

- English: https://kristools.com/calculator/pdf-watermark-remover
- Français: https://kristools.com/fr/calculator/supprimer-un-filigrane-pdf
- Español: https://kristools.com/es/calculator/eliminar-marca-de-agua-pdf
- Deutsch: https://kristools.com/de/calculator/pdf-wasserzeichen-entfernen
- Português: https://kristools.com/pt/calculator/remover-marca-d-agua-de-pdf
- Italiano: https://kristools.com/it/calculator/rimuovere-filigrana-pdf

[Back to the catalog](../../../catalog/practical-life.md)
