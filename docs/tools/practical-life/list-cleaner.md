# List Cleaner: Remove Duplicates and Extract Emails

**Names in other languages**  
Français: Nettoyer une liste : doublons, tri et extraction d'emails  
Español: Limpiador de listas: quitar duplicados y extraer emails  
Deutsch: Listen bereinigen: Duplikate entfernen, E-Mails extrahieren  
Português: Limpar lista: duplicatas, ordenar e extrair e-mails  
Italiano: Pulire una lista: duplicati, ordine ed estrazione email

## What it does

Paste a one-per-line list to drop duplicates and blank lines, sort it and format it for a SQL IN() clause.

The tool handles a one-item-per-line list: it trims spaces and empty lines, applies the chosen letter case, removes duplicates regardless of capitals, sorts, then joins the result as lines, a comma- or semicolon-separated list, or a SQL IN (…) clause. From the 9-address sample list, 6 unique emails remain. For a table with several columns, use the table converter instead.

## How to use it

1. Split by line, then trim leading and trailing spaces and drop empty lines (both options ticked by default).
2. Letter case: lower (default), upper, capitalised first letter of each word, or unchanged.
3. Deduplication: the first occurrence is kept and the comparison always ignores capitals.
4. Sort: A→Z (default), Z→A, by length or original order. A→Z sorting reads numbers as numbers: ref-2 comes before ref-10.
5. Prefix and suffix added to each item, then joining and, if you set a batch size, splitting into chunks.

## Example

The sample list has 9 lines, including [sample address] in capitals and an address padded with spaces. After cleaning: 6 unique items, 3 duplicates removed. With SQL IN() output you get IN ('[sample address]', '[sample address]', '[sample address]', '[sample address]', '[sample address]', '[sample address]'), with apostrophes doubled. With batches of 500, a list of 1,200 addresses gives 3 chunks, handy for a mailing tool or a database that limits the size of an IN().

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [Office and documents](https://kristools.com/category/office)

- English: https://kristools.com/calculator/list-cleaner
- Français: https://kristools.com/fr/calculator/nettoyer-une-liste
- Español: https://kristools.com/es/calculator/limpiador-de-listas
- Deutsch: https://kristools.com/de/calculator/listen-bereinigen
- Português: https://kristools.com/pt/calculator/limpar-uma-lista
- Italiano: https://kristools.com/it/calculator/pulire-una-lista

[Back to the catalog](../../../catalog/practical-life.md)
