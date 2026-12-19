# Excel Table Converter: to SQL, JSON, Markdown and CSV

**Names in other languages**  
Français: Convertisseur de tableau Excel en SQL, JSON, Markdown, CSV  
Español: Conversor de tablas Excel a SQL, JSON, Markdown y CSV  
Deutsch: Excel-Tabellen umwandeln in SQL, JSON, Markdown und CSV  
Português: Conversor de tabela Excel em SQL, JSON, Markdown, CSV  
Italiano: Convertitore tabella Excel in SQL, JSON, Markdown, CSV

## What it does

Paste cells from Excel or a CSV: the separator is detected and you get SQL INSERT, JSON, Markdown or HTML.

Paste cells copied from Excel, Google Sheets or a CSV file: the tool detects the separator from the first line (tab, semicolon, comma or pipe), then produces one SQL INSERT statement per row, a JSON array, or a Markdown, HTML, CSV or box-drawing table. It is meant for multi-column tables; for a plain list of emails or IDs, the list cleaner is a better fit.

## How to use it

1. Rows are split on the most frequent separator in the first line; leading and trailing spaces are trimmed in each cell; a quoted field keeps the separator it contains ("Dupont, Jean" stays one cell).
2. "Remove duplicates" option: a row identical cell by cell to an earlier row is dropped.
3. Filter: only rows with a cell containing the search text (case-insensitive) are kept; the header stays.
4. Sort on one column, ascending or descending: numeric when both values are numbers (decimal commas included, 12,5 before 100), alphabetical otherwise.
5. Conversion. Without a header row, columns are named Col_1, Col_2…

## Example

Paste four tab-separated rows: Name, City, Salary; Martin, Paris, 38000; Dupont, Lyon, 42000; Martin, Paris, 38000. With duplicates removed, a descending sort on Salary and SQL output to the table staff, you get two statements, including INSERT INTO `staff` (`name`, `city`, `salary`) VALUES ('Dupont', 'Lyon', 42000);. Numbers stay unquoted, except those starting with a zero (the postcode 01000 stays text), apostrophes are doubled (L'Isle becomes L''Isle) and any character other than unaccented letters, digits and underscores becomes an underscore in column names: "Prénom" becomes pr_nom.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [Office and documents](https://kristools.com/category/office)

- English: https://kristools.com/calculator/excel-table-converter
- Français: https://kristools.com/fr/calculator/convertisseur-de-tableau-excel
- Español: https://kristools.com/es/calculator/conversor-de-tablas-excel
- Deutsch: https://kristools.com/de/calculator/excel-tabellen-umwandeln
- Português: https://kristools.com/pt/calculator/conversor-de-tabela-excel
- Italiano: https://kristools.com/it/calculator/convertitore-tabella-excel

[Back to the catalog](../../../catalog/practical-life.md)
