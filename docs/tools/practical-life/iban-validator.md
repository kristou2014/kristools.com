# IBAN validator: modulo 97 check and length by country

**Names in other languages**  
Français: Vérifier un IBAN : clé modulo 97, longueur et clé RIB  
Español: Validar IBAN: control módulo 97 y longitud por país  
Deutsch: IBAN prüfen: Prüfziffer Modulo 97 und Länge je Land  
Português: Validar IBAN: chave módulo 97, comprimento e chave RIB  
Italiano: Verifica IBAN: modulo 97, lunghezza e chiave RIB

## What it does

Check an IBAN from 89 countries: length, BBAN format, modulo 97 check digits and French RIB key, with the exact reason for an error and groups of 4.

An IBAN is valid when it has the length set for its country (27 characters in France, 22 in Germany) and its check digits work out: move the first 4 characters to the end, replace each letter with a number (A = 10 … Z = 35), and the resulting large number divided by 97 must leave a remainder of 1. The tool applies this ISO 13616 rule and tells you which step fails.

## How to use it

1. Characters: letters and digits only (spaces ignored).
2. Country: the first two letters must be in the IBAN registry; the detected country is shown.
3. Length: each country has a fixed length, from 15 (Norway) to 33 characters (Russia).
4. BBAN format: the registry sets, position by position, a digit, a letter or either; the tool names the faulty position.
5. Modulo 97 check: the expected remainder is 1; otherwise the tool computes the check digits that would match this BBAN.

## Example

For **FR14 2004 1010 0505 0001 3M02 606** (the SWIFT registry example, with a letter in the account number), the rearranged string is 20041010050500013M02606FR14 and, with M = 22, F = 15 and R = 27, it becomes 200410100505000132202606152714. Divided by 97 it leaves 1, so the IBAN is valid. With DE89 3704 0044 0532 0130 01 (last digit changed) the remainder is 28 and the tool reports wrong check digits.

## Common questions

**How many characters are in an IBAN?**  
It depends on the country, from 15 (Norway) to 33 (Russia). A German IBAN has 22 characters, a UK IBAN 22, a French IBAN 27 and a Spanish IBAN 24.

**How are IBAN check digits calculated?**  
Put the country code followed by 00 after the BBAN, convert letters to numbers (A = 10 … Z = 35) and take the remainder of the division by 97. The check digits are 98 minus that remainder, written with 2 digits. For the French BBAN 20041010050500013M02606 the result is 14.

**Does a valid IBAN prove that the account exists?**  
No. The modulo 97 check catches typing errors (every single-character error and most swaps), but not a closed or non-existent account. Before a SEPA transfer, your bank's payee name check completes the test.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/iban-validator
- Français: https://kristools.com/fr/calculator/verifier-un-iban
- Español: https://kristools.com/es/calculator/validar-iban
- Deutsch: https://kristools.com/de/calculator/iban-pruefen
- Português: https://kristools.com/pt/calculator/validar-iban
- Italiano: https://kristools.com/it/calculator/verificare-un-iban

[Back to the catalog](../../../catalog/practical-life.md)
