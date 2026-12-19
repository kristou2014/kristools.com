# Base64 Encoder and Decoder: Convert Text to Base64

**Names in other languages**  
Français: Encodeur et décodeur Base64 : texte vers Base64 et retour  
Español: Codificador y decodificador Base64 para texto  
Deutsch: Base64 Encoder und Decoder: Text kodieren und dekodieren  
Português: Codificador e decodificador Base64: texto para Base64  
Italiano: Encoder e decoder Base64: testo in Base64 e viceversa

## What it does

Paste text to encode it to Base64, or paste a Base64 string to decode it back to the original text.

Base64 represents bytes with 64 printable characters (A-Z, a-z, 0-9, + and /): every group of 3 bytes becomes 4 characters, which makes the data about a third larger, with one or two = signs as padding when needed. Hello is encoded as SGVsbG8=.

## How to use it

1. Open the tool: [Base64 Encoder and Decoder: Convert Text to Base64](https://kristools.com/calculator/base64-encoder-and-decoder). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

Hello is 5 bytes: 4 × ceiling(5 ÷ 3) = 8 characters, SGVsbG8=, including one padding sign. In decode mode, Qm9uam91cg== shows Bonjour; the unpadded form SGVsbG8 is accepted too.

## Common questions

**Why does a base64 string end with = or ==?**  
Base64 encodes bytes in groups of 3. If 1 byte is left at the end, the output ends with ==; if 2 are left, with a single =. Hello (5 bytes) gives SGVsbG8=, while a 6-byte text has no padding at all.

**How much larger does base64 make data?**  
About a third: 3 bytes become 4 characters, i.e. 4 × ceiling(bytes ÷ 3). A 3 MB file therefore takes about 4 MB once encoded, slightly more if the encoder inserts line breaks.

**How does the tool encode accented letters and the € sign?**  
As UTF-8, like most languages and tools: é gives w6k=, € gives 4oKs, and emoji work too. Base64 produced as Latin-1 (6Q== for é) decodes with a replacement character (�): re-encode the source as UTF-8.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/base64-encoder-and-decoder
- Français: https://kristools.com/fr/calculator/encodeur-et-decodeur-base64
- Español: https://kristools.com/es/calculator/codificador-y-decodificador-base64
- Deutsch: https://kristools.com/de/calculator/base64-encoder-und-decoder
- Português: https://kristools.com/pt/calculator/codificador-e-decodificador-base64
- Italiano: https://kristools.com/it/calculator/encoder-e-decoder-base64

[Back to the catalog](../../../catalog/create.md)
