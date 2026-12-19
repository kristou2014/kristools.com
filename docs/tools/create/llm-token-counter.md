# LLM Token Counter and API Cost Estimator

**Names in other languages**  
Français: Compteur de tokens LLM et estimateur de coût d'API  
Español: Contador de tokens LLM y estimador de coste de API  
Deutsch: LLM Token-Zähler und API-Kostenschätzer  
Português: Contador de tokens de LLM e estimador de custo de API  
Italiano: Contatore di token LLM e stima del costo API

## What it does

Paste a prompt to estimate its token count and API cost for the model you pick (GPT, Gemini, Claude and more).

The tool estimates the token count without an official tokenizer: characters ÷ 3.9, plus 0.3 token per code symbol and 0.8 per non-ASCII character (accents, emojis), with at least one token per word. The prompt cost is tokens ÷ 1,000,000 × the model's input price. Expect roughly 1 token per 4 characters of plain English; other languages and code need more.

## How to use it

1. Open the tool: [LLM Token Counter and API Cost Estimator](https://kristools.com/calculator/llm-token-counter). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

The English sample text (474 characters, 61 words, 36 symbols, no accented characters) gives 133 tokens, or $0.00002 with GPT-4o mini at $0.15 per million. An English text of 100,000 characters with 2,222 full stops gives 26,306 tokens: $0.066 of input with GPT-4o at $2.50 per million, and 20.6% of its 128,000-token window.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/llm-token-counter
- Français: https://kristools.com/fr/calculator/compteur-de-tokens-llm
- Español: https://kristools.com/es/calculator/contador-de-tokens-llm
- Deutsch: https://kristools.com/de/calculator/llm-token-zaehler
- Português: https://kristools.com/pt/calculator/contador-de-tokens-de-llm
- Italiano: https://kristools.com/it/calculator/contatore-di-token-llm

[Back to the catalog](../../../catalog/create.md)
