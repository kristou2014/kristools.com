# JSON to TypeScript Interface Converter (Online)

**Names in other languages**  
Français: Convertir JSON en TypeScript : interfaces, objets imbriqués  
Español: Convertir JSON a TypeScript: interfaces y objetos anidados  
Deutsch: JSON zu TypeScript Interface Konverter (online)  
Português: JSON para TypeScript: interfaces e objetos aninhados  
Italiano: Convertire JSON in TypeScript: interfacce annidate

## What it does

Paste JSON and get TypeScript interfaces: nested objects, arrays, null, optional fields, readonly and export options, all generated in your browser.

To convert JSON to a TypeScript type, each value maps to its type (string, number, boolean, null), each nested object becomes an interface named after its key, and each array becomes T[]. A field missing from some elements of an array of objects is declared optional (?).

## How to use it

1. Open the tool: [JSON to TypeScript Interface Converter (Online)](https://kristools.com/calculator/json-to-typescript). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

For **[{"a":1,"b":null},{"a":"x"}]** you get **RootItem[]** with **a: number | string** and **b?: null**.

## Common questions

**How do I convert JSON to a TypeScript interface?**  
Paste the JSON into the tool: each object becomes an interface, each array a T[], and null is added as a union. Then copy the result into a .ts file.

**How does TypeScript handle a field present in only some objects?**  
If a key is missing from at least one object in an array, it is declared optional with a question mark (coupon?: string). The field can then be undefined.

**Should I use interface or type for JSON data?**  
Both describe a JSON object well. interface can be merged and extended with extends; type also supports unions. For API data, interface is the most common choice.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/json-to-typescript
- Français: https://kristools.com/fr/calculator/convertir-json-en-typescript
- Español: https://kristools.com/es/calculator/convertir-json-a-typescript
- Deutsch: https://kristools.com/de/calculator/json-zu-typescript
- Português: https://kristools.com/pt/calculator/converter-json-em-typescript
- Italiano: https://kristools.com/it/calculator/convertire-json-in-typescript

[Back to the catalog](../../../catalog/create.md)
