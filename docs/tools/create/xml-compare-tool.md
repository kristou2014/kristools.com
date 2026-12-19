# XML Compare Tool: Differences Between Two XML Files

**Names in other languages**  
Français: Comparateur XML : différences entre deux fichiers XML  
Español: Comparador XML: diferencias entre dos archivos XML  
Deutsch: XML-Vergleich: Unterschiede zwischen zwei XML-Dateien  
Português: Comparador de XML: diferenças entre dois arquivos XML  
Italiano: Confronto XML: trovare le differenze tra due file XML

## What it does

Paste two XML documents to see, node by node, which tags, attributes and text were added, removed or changed.

The comparator parses both documents with the browser's XML parser, then compares the trees node by node: tag name, attributes (in any order) and the direct text of each element. Elements carrying an id attribute are matched by that identifier, all others by position. Every node ends up added, removed, modified or unchanged.

## How to use it

1. Open the tool: [XML Compare Tool: Differences Between Two XML Files](https://kristools.com/calculator/xml-compare-tool). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

Version 1: root with version = 1.0, a settings block where theme is dark, two users (id 1 Alice, id 2 Bob with role Admin). Version 2: version = 1.1, theme is light, an extra notifications tag, Bob becomes SuperAdmin and a user with id 3 (Charlie) appears. Result: 3 modified nodes (the root for its attribute, theme, Bob's role), 4 added nodes (notifications, user 3 and its two children) and 3 removed (user 1 with name and email). User 2 itself stays unchanged but contains a change.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/xml-compare-tool
- Français: https://kristools.com/fr/calculator/comparateur-xml
- Español: https://kristools.com/es/calculator/comparador-xml
- Deutsch: https://kristools.com/de/calculator/xml-vergleich
- Português: https://kristools.com/pt/calculator/comparador-de-xml
- Italiano: https://kristools.com/it/calculator/confronto-xml

[Back to the catalog](../../../catalog/create.md)
