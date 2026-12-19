# French Social Security Number Key Calculator (France NIR)

**Names in other languages**  
Français: Clé de sécurité sociale (France) : calcul et vérification  
Español: Clave del número de seguridad social de Francia (NIR)  
Deutsch: Sozialversicherungsnummer Frankreich: NIR-Schlüssel prüfen  
Português: Chave da seguridade social (França): calcular e validar  
Italiano: Chiave sécurité sociale francese: calcolo e verifica

## What it does

Calculate the key of a French social security number (France NIR: 97 − number mod 97), check all 15 digits, Corsica 2A/2B, and decode it.

In France, the key of a social security number (NIR) is 97 minus the remainder of the first 13 digits divided by 97, so it ranges from 01 to 97. For Corsica, the letters A and B are replaced by 0 and 1,000,000 (2A) or 2,000,000 (2B) is subtracted before dividing. A wrong key almost always reveals a typing error.

## How to use it

1. Open the tool: [French Social Security Number Key Calculator (France NIR)](https://kristools.com/calculator/french-social-security-number). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

- **INSEE example**: a man born in December 2021 in Coulommiers, 1 21 12 77 131 232. 1211277131232 mod 97 = 47, key = 97 − 47 = **50**.
- **Corse-du-Sud**: 2 91 01 2A 004 123 becomes 2910102004123, minus 1,000,000 = 2910101004123; remainder 61, key **36**.
- **Born in Algeria**: 1 75 03 99 352 012, remainder 44, key **53**.

## Common questions

**How do I calculate the key of a French social security number?**  
Take the first 13 digits, divide them by 97 and subtract the remainder from 97. For 1 21 12 77 131 232, the remainder is 47 and the key is 50. The result always ranges from 01 to 97.

**How is the key calculated for someone born in Corsica (2A or 2B)?**  
INSEE replaces the letter with 0, then subtracts 1,000,000 for 2A or 2,000,000 for 2B before dividing by 97. This is the same as reading 2A as 19 and 2B as 18. People born in Corsica before 1976 have code 20, which is calculated normally.

**What does 99 mean in a French social security number?**  
Code 99 in place of the department means a birth abroad; the next 3 digits are the INSEE country code (352 Algeria, 350 Morocco, 351 Tunisia, 109 Germany). For births in Algeria, Morocco or Tunisia before independence, codes 91 to 96 may replace 99.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/french-social-security-number
- Français: https://kristools.com/fr/calculator/cle-de-securite-sociale-france
- Español: https://kristools.com/es/calculator/seguridad-social-de-francia
- Deutsch: https://kristools.com/de/calculator/sozialversicherungsnummer-frankreich
- Português: https://kristools.com/pt/calculator/chave-de-seguridade-social-franca
- Italiano: https://kristools.com/it/calculator/chiave-securite-sociale-francia

[Back to the catalog](../../../catalog/practical-life.md)
