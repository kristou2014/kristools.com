# ISBN lookup: find a book, check digit, ISBN-10 to 13

**Names in other languages**  
Français: Recherche ISBN : trouver un livre et vérifier la clé  
Español: Buscar libro por ISBN: dígito de control e ISBN 10 a 13  
Deutsch: ISBN-Suche: Buch finden, Prüfziffer prüfen, ISBN-10 in 13  
Português: Busca por ISBN: encontrar um livro e verificar o dígito  
Italiano: Ricerca ISBN: trovare un libro e verificare il codice

## What it does

Enter an ISBN: the tool validates the check digit, converts between ISBN-10 and ISBN-13 and shows title, author, publisher and cover from Open Library.

The last character of an ISBN is a check digit: for an ISBN-10, the digits multiplied by 10, 9, 8… down to 1 must add up to a multiple of 11 (X stands for 10); for an ISBN-13, the digits weighted alternately by 1 and 3 must add up to a multiple of 10. To go from 10 to 13 digits, put 978 in front of the first 9 digits and recalculate the check digit.

## How to use it

1. Open the tool: [ISBN lookup: find a book, check digit, ISBN-10 to 13](https://kristools.com/calculator/isbn-lookup). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

Le Petit Prince published by Gallimard has the ISBN-10 2-07-061275-9. Weighted sum of the first 9 digits: 2×10 + 0×9 + 7×8 + 0×7 + 6×6 + 1×5 + 2×4 + 7×3 + 5×2 = 156. 156 divided by 11 leaves 2, so the check digit is 11 − 2 = 9. As an ISBN-13: 978207061275, weighted 1-3-1-3… sum = 112, check digit 10 − 2 = 8, giving 978-2-07-061275-8.

## Common questions

**How do I convert an ISBN-10 to an ISBN-13?**  
Drop the ISBN-10 check digit, put 978 in front of the remaining 9 digits and recalculate: add the 12 digits weighted 1, 3, 1, 3…, and the check digit is 10 minus the remainder of that sum divided by 10 (0 if the remainder is 0). Example: 0-14-032872-1 becomes 978-0-14-032872-1.

**What does the X at the end of an ISBN mean?**  
In an ISBN-10 the check digit is computed modulo 11, so it can be 10; it is written X to keep a single character. An ISBN-13 is computed modulo 10 and never contains an X.

**Where do I find a book's ISBN?**  
It is printed on the back of the title page (the copyright page) and under the barcode on the back cover; the 13 digits of a book's EAN barcode are its ISBN-13. Since 1 January 2007, new ISBNs have been issued in the 13-digit format.

## Links

Universe: [Health and learning](https://kristools.com/category/health-learning) · Theme: [School and learning](https://kristools.com/category/school)

- English: https://kristools.com/calculator/isbn-lookup
- Français: https://kristools.com/fr/calculator/recherche-isbn
- Español: https://kristools.com/es/calculator/buscar-libro-por-isbn
- Deutsch: https://kristools.com/de/calculator/isbn-suche
- Português: https://kristools.com/pt/calculator/busca-por-isbn
- Italiano: https://kristools.com/it/calculator/ricerca-isbn

[Back to the catalog](../../../catalog/health-learning.md)
