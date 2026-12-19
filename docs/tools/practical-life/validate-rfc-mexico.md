# Validate RFC (Mexico): tax ID checker with check digit

**Names in other languages**  
Français: Validar RFC : vérifier un RFC du Mexique (clé de contrôle)  
Español: Validar RFC México: verificador de RFC y dígito verificador  
Deutsch: RFC validieren (Mexiko): Steuernummer prüfen  
Português: Validar RFC do México: homoclave e dígito verificador  
Italiano: Validar RFC: verifica RFC Messico (cifra di controllo)

## What it does

Check an RFC from Mexico for an individual (13 characters) or a company (12): structure, date, homoclave and check digit, with the reason for any error.

In Mexico, the SAT's RFC has 13 characters for an individual (4 letters, YYMMDD date, 3-character homoclave) and 12 for a company (3 letters). The last character is a check digit: weight the values of the first 12 characters from 13 down to 2, take the remainder of the sum divided by 11, then 11 minus that remainder (0 if the remainder is zero, A if it equals 10).

## How to use it

1. Open the tool: [Validate RFC (Mexico): tax ID checker with check digit](https://kristools.com/calculator/validate-rfc-mexico). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

The SAT's own RFC belongs to a company, so a space is added in front to reach 12 positions. Dictionary: digits 0-9, A = 10 to N = 23, & = 24, O = 25 to Z = 36, space = 37, Ñ = 38. Sum: 37×13 + 29×12 (S) + 10×11 (A) + 30×10 (T) + 9×9 + 7×8 + 0×7 + 7×6 + 0×5 + 1×4 + 23×3 (N) + 23×2 (N) = **1,537**. 1,537 mod 11 = 8, so the check digit is 11 − 8 = **3**: SAT970701NN3 is valid, SAT970701NN4 is not.

## Common questions

**How many characters does an RFC have?**  
13 for an individual (4 letters, 6 date digits, 3-character homoclave) and 12 for a company, which has only 3 letters. A 10-character RFC lacks the homoclave and is incomplete for invoicing.

**What is the last character of an RFC for?**  
It is a check digit (0 to 9 or A) computed from the previous 12 characters with a weighted sum modulo 11. A typo in any letter or digit almost always makes it inconsistent.

**Can I calculate my homoclave online?**  
Not reliably: the SAT does not publish how the first two homoclave characters are derived. Only the final check digit can be recomputed. Your full RFC appears on the Constancia de Situación Fiscal issued by the SAT.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/validate-rfc-mexico
- Français: https://kristools.com/fr/calculator/verifier-un-rfc-du-mexique
- Español: https://kristools.com/es/calculator/validar-rfc-mexico
- Deutsch: https://kristools.com/de/calculator/rfc-validieren-mexiko
- Português: https://kristools.com/pt/calculator/verificar-um-rfc-do-mexico
- Italiano: https://kristools.com/it/calculator/verificare-un-rfc-del-messico

[Back to the catalog](../../../catalog/practical-life.md)
