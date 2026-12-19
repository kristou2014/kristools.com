# SQL Formatter: Beautify and Indent SQL Queries

**Names in other languages**  
Français: Formateur SQL : indenter et embellir vos requêtes  
Español: Formateador SQL: indente y embellezca sus consultas  
Deutsch: SQL Formatter: SQL-Abfragen einrücken und verschönern  
Português: Formatador de SQL: indentar e embelezar consultas  
Italiano: Formattatore SQL: indentare e formattare le query

## What it does

Paste a query: one clause per line, 2 or 4 space or tab indentation, and keywords in upper or lower case.

The formatter puts each clause (SELECT, FROM, WHERE, GROUP BY…) on its own line, indents columns and conditions by 2 or 4 spaces or a tab, and switches keywords to upper or lower case. It relies on the open-source sql-formatter library and supports 7 dialects: standard SQL, MySQL, PostgreSQL, T-SQL, PL/SQL, SQLite and BigQuery. Processing happens in the browser; the query is not sent anywhere.

## How to use it

1. Open the tool: [SQL Formatter: Beautify and Indent SQL Queries](https://kristools.com/calculator/sql-formatter). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

One-line input: select u.id, count(*) as nb from users u join orders o on u.id = o.user_id where o.status = 'completed' group by u.id

Output in standard SQL, 2 spaces, upper-case keywords:SELECT  u.id,  count(*) AS nbFROM  users u  JOIN orders o ON u.id = o.user_idWHERE  o.status = 'completed'GROUP BY  u.id

The function name count keeps its case; only keywords change. Quoted strings and comments are kept as they are.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/sql-formatter
- Français: https://kristools.com/fr/calculator/formateur-sql
- Español: https://kristools.com/es/calculator/formateador-sql
- Deutsch: https://kristools.com/de/calculator/sql-formatter
- Português: https://kristools.com/pt/calculator/formatador-de-sql
- Italiano: https://kristools.com/it/calculator/formattatore-sql

[Back to the catalog](../../../catalog/create.md)
