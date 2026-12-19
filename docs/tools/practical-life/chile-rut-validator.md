# Validar RUT: Chile RUT validator and check digit calculator

**Names in other languages**  
Français: Validar RUT : vérifier un RUT du Chili, dígito verificador  
Español: Validar RUT Chile: verificador de RUT y dígito verificador  
Deutsch: RUT Chile prüfen (validar RUT): Prüfziffer berechnen  
Português: Validar RUT do Chile e calcular o dígito verificador  
Italiano: Validar RUT: verifica RUT del Cile e dígito verificador

## What it does

Check a RUT or RUN from Chile and calculate its dígito verificador (modulo 11, K and 0), with or without dots, and see why a number fails.

In Chile, the check digit (dígito verificador) of a RUT uses the modulo 11 method: multiply the digits from right to left by 2, 3, 4, 5, 6, 7 and then 2, 3… again, add the products, and the digit is 11 minus the remainder of the sum divided by 11. A result of 11 gives 0 and a result of 10 gives the letter K. For example, 12.345.678 has check digit 5 (12.345.678-5).

## How to use it

1. Open the tool: [Validar RUT: Chile RUT validator and check digit calculator](https://kristools.com/calculator/chile-rut-validator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

For 12.345.678: 8×2 + 7×3 + 6×4 + 5×5 + 4×6 + 3×7 + 2×2 + 1×3 = 138. 138 mod 11 = 6 and 11 − 6 = 5, so the full RUT is **12.345.678-5**. For the RUT of Chile's tax service (SII), 60.803.000, the sum is 89, the remainder 1 and 11 − 1 = 10: the digit is **K** (60.803.000-K).

## Common questions

**What does the letter K at the end of a Chilean RUT mean?**  
K replaces the check digit when the calculation gives 10, because the dígito verificador must be a single character. The SII's own RUT, 60.803.000-K, is an example. Upper or lower case k are equivalent.

**How do you calculate the check digit of a RUT?**  
Multiply the digits from right to left by 2, 3, 4, 5, 6, 7 and then 2, 3…, add the products and subtract the remainder of the sum divided by 11 from 11. For 12.345.678 the sum is 138, the remainder 6 and the digit 5. A result of 11 gives 0 and a result of 10 gives K.

**Is a valid RUT always assigned to someone?**  
No. The check digit only proves the number is arithmetically consistent, and about one random number in eleven passes the test. To know whether a taxpayer exists you need to check with the SII.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/chile-rut-validator
- Français: https://kristools.com/fr/calculator/verifier-un-rut-du-chili
- Español: https://kristools.com/es/calculator/validar-rut-chile
- Deutsch: https://kristools.com/de/calculator/rut-chile-pruefen
- Português: https://kristools.com/pt/calculator/verificar-um-rut-do-chile
- Italiano: https://kristools.com/it/calculator/verificare-un-rut-del-cile

[Back to the catalog](../../../catalog/practical-life.md)
