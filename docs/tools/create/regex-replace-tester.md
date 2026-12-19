# Regex Tester with Replace: Live Matches and Capture Groups

**Names in other languages**  
Français: Testeur d'expressions régulières (regex) avec remplacement  
Español: Probador de expresiones regulares (regex) con reemplazo  
Deutsch: Reguläre Ausdrücke testen: Regex-Tester mit Ersetzen  
Português: Testador de regex: expressões regulares e substituição  
Italiano: Tester di espressioni regolari (regex) con sostituzione

## What it does

Test a JavaScript regex on your text: highlighted matches, positions, capture groups, replacement with $1 and $2, token explanations and ready-made patterns.

Each pair of parentheses in a regular expression captures part of the match, numbered from left to right ($1, $2…), which the replacement can reuse. The tool highlights matches in the text, breaks down the captured groups of each one, names the syntax elements found in the pattern and gives you the equivalent JavaScript code.

## How to use it

1. Open the tool: [Regex Tester with Replace: Live Matches and Capture Groups](https://kristools.com/calculator/regex-replace-tester). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

The ISO date preset captures year, month and day in three groups. On its sample sentence it keeps 2026-08-25 and 2026-12-31 and skips 2026-13-40, an impossible month. The replacement $3/$2/$1 produces 25/08/2026 and 31/12/2026.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/regex-replace-tester
- Français: https://kristools.com/fr/calculator/testeur-expressions-regulieres
- Español: https://kristools.com/es/calculator/probador-de-expresiones-regulares
- Deutsch: https://kristools.com/de/calculator/regulaere-ausdruecke-testen
- Português: https://kristools.com/pt/calculator/testador-de-expressoes-regulares-regex
- Italiano: https://kristools.com/it/calculator/tester-di-espressioni-regolari-regex

[Back to the catalog](../../../catalog/create.md)
