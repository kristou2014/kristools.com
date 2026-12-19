# JSON Formatter & Validator: Beautify or Minify JSON

**Names in other languages**  
Français: JSON Formatter et validateur : indenter ou minifier  
Español: JSON Formatter y validador: formatee o minifique JSON  
Deutsch: JSON Formatter & Validator: formatieren und minifizieren  
Português: Formatador e validador de JSON: indentar ou minificar  
Italiano: JSON Formatter e validatore: indentare o minificare

## What it does

Paste JSON to spot syntax errors, re-indent it with 2 spaces or minify it by stripping all whitespace.

Validation relies on the browser's JSON parser (JSON.parse), which enforces the strict RFC 8259 syntax: double quotes only, no trailing comma, no comments. Beautify re-indents with 2 spaces, Minify strips all optional whitespace, and Fix attempts three automatic repairs before validating again.

## How to use it

1. Open the tool: [JSON Formatter & Validator: Beautify or Minify JSON](https://kristools.com/calculator/json-formatter). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

The input {name: 'Kristools', 'tags': ['finance', 'sante',], actif: true,} is invalid. After Fix and Minify it becomes {"name":"Kristools","tags":["finance","sante"],"actif":true}, 60 characters versus 86 in the indented version.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/json-formatter
- Français: https://kristools.com/fr/calculator/json-formatter
- Español: https://kristools.com/es/calculator/json-formatter
- Deutsch: https://kristools.com/de/calculator/json-formatter
- Português: https://kristools.com/pt/calculator/formatador-de-json
- Italiano: https://kristools.com/it/calculator/json-formatter

[Back to the catalog](../../../catalog/create.md)
