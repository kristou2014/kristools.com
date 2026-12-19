# Validate CURP (Mexico): CURP checker with check digit

**Names in other languages**  
Français: Validar CURP : vérifier une CURP du Mexique et la décoder  
Español: Validar CURP México: verificador y dígito verificador  
Deutsch: CURP validieren (Mexiko): CURP prüfen und entschlüsseln  
Português: Validar CURP do México e decodificar os dados  
Italiano: Validar CURP: verifica e decodifica una CURP messicana

## What it does

Check a CURP from Mexico: 18-character structure, birth date, sex, state code and check digit, with the exact reason when a key is invalid.

A CURP (Clave Única de Registro de Población), Mexico's population ID, has 18 characters: four letters taken from the names, the birth date YYMMDD, sex, the state-of-birth code, three inner consonants, a century character and a check digit. The check digit equals (10 − weighted sum mod 10) mod 10, using weights 18 down to 2 on the first 17 characters.

## How to use it

1. Open the tool: [Validate CURP (Mexico): CURP checker with check digit](https://kristools.com/calculator/validate-curp-mexico). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

For the fictitious CURP LORX350217HNEPDV0, the dictionary values (0-9, A-N, Ñ, O-Z) are L = 21, O = 25, R = 28, X = 34, then the digits, H = 17, N = 23, E = 14, P = 26, D = 13, V = 32. Multiplied by weights 18 to 2 they add up to **2,622**. 2,622 mod 10 = 2, so the check digit is 10 − 2 = **8**: LORX350217HNEPDV08 is valid, LORX350217HNEPDV09 is not. It decodes as a man born on 17 February 1935 abroad (NE).

## Common questions

**How can I tell if a CURP is valid?**  
A valid CURP has 18 characters, a real birth date, sex H or M, a RENAPO state code and a matching check digit. The last digit is recomputed from the first 17 characters; if it differs, the key was mistyped. Only the official lookup on gob.mx/curp confirms that it is assigned to a person.

**What does the second-to-last character of a CURP mean?**  
Position 17 shows the century of birth and separates namesakes. It is a digit (0 to 9) for people born up to 31 December 1999 and a letter for births from 1 January 2000.

**Why does my CURP contain an X?**  
RENAPO uses X to replace an Ñ, a special character (apostrophe, hyphen), a missing inner vowel or consonant, or the second letter when the first four would spell an offensive word. An X in position 2 or in positions 14 to 16 is therefore normal.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/validate-curp-mexico
- Français: https://kristools.com/fr/calculator/verifier-une-curp-du-mexique
- Español: https://kristools.com/es/calculator/validar-curp-mexico
- Deutsch: https://kristools.com/de/calculator/curp-validieren-mexiko
- Português: https://kristools.com/pt/calculator/verificar-uma-curp-do-mexico
- Italiano: https://kristools.com/it/calculator/verificare-una-curp-del-messico

[Back to the catalog](../../../catalog/practical-life.md)
