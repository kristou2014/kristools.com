# Validar CUIT: Argentina CUIT checker and CUIL from DNI

**Names in other languages**  
Français: Validar CUIT : vérifier un CUIT d'Argentine, CUIL par DNI  
Español: Validar CUIT y CUIL (Argentina): verificador y CUIL por DNI  
Deutsch: CUIT/CUIL in Argentinien prüfen (validar CUIT): CUIL aus DNI  
Português: Validar CUIT da Argentina e calcular CUIL pelo DNI  
Italiano: Validar CUIT: verifica CUIT dell'Argentina e CUIL dal DNI

## What it does

Check a CUIT or CUIL from Argentina (modulo 11, prefixes 20, 27, 23, 30) and calculate the CUIL from a DNI and sex, with the reason a number fails.

In Argentina, a CUIT or CUIL has 11 digits: a prefix (20 male, 27 female, 30 company), the 8-digit DNI number and a check digit. That digit is 11 minus the remainder of dividing by 11 the sum of the first 10 digits weighted by 5, 4, 3, 2, 7, 6, 5, 4, 3, 2; 11 gives 0, and a result of 10 switches the prefix to 23. For example, a woman with DNI 30.123.456 has CUIL 27-30123456-8.

## How to use it

1. Open the tool: [Validar CUIT: Argentina CUIT checker and CUIL from DNI](https://kristools.com/calculator/argentina-cuit-checker). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

- Woman, DNI 30.123.456: 2×5 + 7×4 + 3×3 + 0×2 + 1×7 + 2×6 + 3×5 + 4×4 + 5×3 + 6×2 = 124; 124 mod 11 = 3; 11 − 3 = 8, giving **27-30123456-8**.
- Man, DNI 10.000.005: with prefix 20 the result is 10, so the CUIL becomes **23-10000005-9**.
- AFIP (now ARCA) CUIT 33-69345023-9: sum 145, remainder 2, digit 9, the number is valid.

## Common questions

**How do I get my CUIL from my DNI?**  
Put prefix 20 (male) or 27 (female) in front of the 8-digit DNI and compute the check digit with modulo 11 and the weights 5, 4, 3, 2, 7, 6, 5, 4, 3, 2. A woman with DNI 30.123.456 gets 27-30123456-8. The CUIL actually assigned appears on the ANSES CUIL certificate.

**Why do some CUILs start with 23?**  
When the calculation with 20 or 27 gives 10, that combination is not issued: the prefix becomes 23, with check digit 9 for a man and 4 for a woman. Prefixes 23 and 24 are also used to separate two people who would otherwise get the same number.

**What is the difference between CUIT and CUIL?**  
The CUIL identifies an employee with the social security agency (ANSES); the CUIT is the tax ID ARCA gives to any person or company with a taxable activity. For the same person the number is usually identical.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/argentina-cuit-checker
- Français: https://kristools.com/fr/calculator/verifier-un-cuit-argentine
- Español: https://kristools.com/es/calculator/validar-cuit-y-cuil-argentina
- Deutsch: https://kristools.com/de/calculator/cuit-cuil-in-argentinien-pruefen
- Português: https://kristools.com/pt/calculator/verificar-um-cuit-da-argentina
- Italiano: https://kristools.com/it/calculator/verificare-un-cuit-argentino

[Back to the catalog](../../../catalog/practical-life.md)
