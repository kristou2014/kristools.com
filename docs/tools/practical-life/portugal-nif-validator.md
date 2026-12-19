# Portugal NIF validator: check a número de contribuinte

**Names in other languages**  
Français: Vérifier un NIF du Portugal : número de contribuinte et clé  
Español: Validar NIF de Portugal: comprobar el número de contribuinte  
Deutsch: NIF Portugal prüfen: número de contribuinte validieren  
Português: Validar NIF Portugal: número de contribuinte e dígito  
Italiano: Verifica NIF del Portogallo: número de contribuinte

## What it does

Check a Portugal NIF (9 digits): modulo 11 check digit, taxpayer type from the prefix (1, 2, 3, 45, 5…) and the exact reason a number fails.

In Portugal, the NIF (número de identificação fiscal) has 9 digits and the last one is a modulo 11 check digit: multiply the first 8 digits by 9, 8, 7, 6, 5, 4, 3 and 2, add them up, and the check digit is 11 minus the remainder of the sum divided by 11 (0 when that remainder is 0 or 1). The first one or two digits give the taxpayer type: 1, 2 or 3 for a resident individual, 5 for a company, 45 for a non-resident.

## How to use it

1. Open the tool: [Portugal NIF validator: check a número de contribuinte](https://kristools.com/calculator/portugal-nif-validator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

- **123 456 789**: 1×9 + 2×8 + 3×7 + 4×6 + 5×5 + 6×4 + 7×3 + 8×2 = 156; 156 mod 11 = 2; check digit 11 − 2 = 9, so the number is valid (individual).
- **123 456 788**: same sum, the expected check digit is 9, not 8, and the tool says so.
- **450 000 001** (non-resident): 4×9 + 5×8 = 76; 76 mod 11 = 10; check digit 11 − 10 = 1: valid.

## Common questions

**How do I check whether a Portuguese NIF is valid?**  
Multiply the first 8 digits by 9, 8, 7, 6, 5, 4, 3 and 2, add them up and take the remainder of the sum divided by 11. The check digit (9th digit) is 11 minus that remainder, or 0 when the remainder is 0 or 1. For 123 456 789 the sum is 156, the remainder 2 and the check digit 9.

**What does a NIF starting with 45 mean?**  
Prefix 45 is reserved for non-resident individuals whose only Portuguese income is taxed by final withholding. Residents get a NIF starting with 1, 2 or 3, and companies one starting with 5.

**Does a valid NIF always belong to someone?**  
No. The check digit only proves the number is consistent: roughly one 9-digit number in eleven passes with an allowed prefix. Only the Autoridade Tributária confirms that a taxpayer exists.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/portugal-nif-validator
- Français: https://kristools.com/fr/calculator/verifier-un-nif-du-portugal
- Español: https://kristools.com/es/calculator/validar-nif-de-portugal
- Deutsch: https://kristools.com/de/calculator/nif-portugal-pruefen
- Português: https://kristools.com/pt/calculator/verificar-um-nif-de-portugal
- Italiano: https://kristools.com/it/calculator/verificare-un-nif-del-portogallo

[Back to the catalog](../../../catalog/practical-life.md)
