# Brazil CNPJ validator and generator (alphanumeric 2026)

**Names in other languages**  
Français: Vérifier un CNPJ (Brésil), alphanumérique 2026 et générateur  
Español: Validar CNPJ de Brasil (alfanumérico 2026) y generador  
Deutsch: CNPJ Brasilien prüfen (alphanumerisch 2026) und Generator  
Português: Validador de CNPJ alfanumérico 2026 e gerador (Brasil)  
Italiano: Verifica CNPJ (Brasile) alfanumerico 2026 e generatore

## What it does

Validate a CNPJ from Brazil (validar CNPJ), numeric or alphanumeric since July 2026: check digits, the reason a number fails and a test generator.

In Brazil, the CNPJ has 14 positions: an 8-character root, a 4-character establishment number (0001 for the head office) and 2 modulo 11 check digits computed with weights 5, 4, 3, 2, 9 down to 2, then 6, 5, 4, 3, 2, 9 down to 2. Since July 2026 the first 12 positions may contain letters, worth their ASCII code minus 48 (A = 17); the check digits stay numeric.

## How to use it

1. Open the tool: [Brazil CNPJ validator and generator (alphanumeric 2026)](https://kristools.com/calculator/brazil-cnpj-validator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

- **11.222.333/0001-81** (numeric): sum 102, remainder 3, first digit 8; then 120, remainder 10, second digit 1.
- **12.ABC.345/01DE-35** (example published by Serpro): values 1, 2, 17, 18, 19, 3, 4, 5, 0, 1, 20, 21; sum 459, remainder 8, first digit 3; then 424, remainder 6, second digit 5.
- **11.222.333/0001-82**: invalid, the tool says 81 was expected.

## Common questions

**Since when can a CNPJ contain letters?**  
Normative Instruction RFB No. 2,229/2024 introduced the alphanumeric CNPJ for new registrations from July 2026, and the Receita Federal issued the first one on 31 July 2026. Existing numeric CNPJs remain valid and are not renumbered.

**How are the check digits of a CNPJ with letters calculated?**  
Convert each character to its ASCII code minus 48: digits keep their value, A is 17, B is 18 and so on. Then apply the usual modulo 11 with weights 5, 4, 3, 2, 9 down to 2, then 6, 5, 4, 3, 2, 9 down to 2. For 12.ABC.345/01DE the result is 35.

**What does 0001 mean in a CNPJ?**  
Positions 9 to 12 number the establishment: 0001 is usually the head office (matriz), and 0002, 0003… are branches. The first 8 positions, the root, are shared by every establishment of the company.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/brazil-cnpj-validator
- Français: https://kristools.com/fr/calculator/verifier-un-cnpj-bresil
- Español: https://kristools.com/es/calculator/validar-cnpj-de-brasil
- Deutsch: https://kristools.com/de/calculator/cnpj-brasilien-pruefen
- Português: https://kristools.com/pt/calculator/validar-cnpj-brasil
- Italiano: https://kristools.com/it/calculator/verificare-un-cnpj-brasile

[Back to the catalog](../../../catalog/practical-life.md)
