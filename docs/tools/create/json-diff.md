# Smart JSON Diff & Structural Comparison Tool

**Names in other languages**  
Français: Comparateur JSON : diff de structure et de valeurs  
Español: Comparador de JSON: diferencias de estructura y valores  
Deutsch: JSON vergleichen: Diff von Struktur und Werten  
Português: Comparador de JSON: diff de estrutura e de valores  
Italiano: Confronto JSON: diff di struttura e di valori

## What it does

Compare two JSON objects side-by-side in real time with automatic validation, deep recursive structural diff, and formatting.

The tool parses both JSON documents and walks them key by key: each path (for example settings.theme) is classed as added, removed, modified or type changed. Key order is ignored, but arrays are compared position by position.

## How to use it

1. Open the tool: [Smart JSON Diff & Structural Comparison Tool](https://kristools.com/calculator/json-diff). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

With the two sample documents the tool finds 7 differences: appName, version, settings.theme, settings.notifications and settings.maxItems modified (50 becomes 100), settings.cacheEnabled added and tags.3 ("ai") added. The unchanged key active is not listed.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/json-diff
- Français: https://kristools.com/fr/calculator/comparateur-json
- Español: https://kristools.com/es/calculator/comparador-de-json
- Deutsch: https://kristools.com/de/calculator/json-vergleichen
- Português: https://kristools.com/pt/calculator/comparador-de-json
- Italiano: https://kristools.com/it/calculator/confronto-json

[Back to the catalog](../../../catalog/create.md)
