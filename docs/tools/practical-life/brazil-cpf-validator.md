# Brazil CPF validator and generator (validar CPF)

**Names in other languages**  
Français: Vérifier un CPF (Brésil) et générer un CPF de test  
Español: Validar CPF de Brasil y generador de CPF de prueba  
Deutsch: CPF Brasilien prüfen und Test-CPF generieren  
Português: Validador de CPF (Brasil) e gerador de CPF de teste  
Italiano: Verificare un CPF (Brasile) e generare un CPF di test

## What it does

Validate a CPF from Brazil (validar CPF): modulo 11 check digits, the reason a number fails, tax region from the 9th digit and a test number generator.

In Brazil, the CPF has 11 digits: 9 base digits followed by 2 check digits computed with modulo 11. The first weights the first 9 digits by 10 down to 2, the second weights the first 10 digits by 11 down to 2; a remainder below 2 gives 0, otherwise the digit is 11 minus the remainder. The 9th digit shows the tax region where the CPF was registered.

## How to use it

1. Open the tool: [Brazil CPF validator and generator (validar CPF)](https://kristools.com/calculator/brazil-cpf-validator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

- **529.982.247-25**: 5×10 + 2×9 + 9×8 + 9×7 + 8×6 + 2×5 + 2×4 + 4×3 + 7×2 = 295, remainder 9, first digit 2; then 347, remainder 6, second digit 5. Valid, 9th digit 7: region 7 (ES, RJ).
- **529.982.247-26**: invalid, the tool says 25 was expected.
- **100.000.001-08**: the first sum is 12, remainder 1, so the digit is **0**; the second sum is 14, remainder 3, digit 8.

## Common questions

**How are the last two digits of a CPF calculated?**  
Multiply the first 9 digits by 10 down to 2, add them and take the remainder of the sum divided by 11: a remainder of 0 or 1 gives 0, otherwise the digit is 11 minus the remainder. Repeat on the first 10 digits with weights 11 down to 2 for the second digit. For 529.982.247 you get 2 then 5.

**What does the 9th digit of a CPF mean?**  
It is the Receita Federal tax region where the CPF was registered: 8 for São Paulo, 7 for Rio de Janeiro and Espírito Santo, 0 for Rio Grande do Sul, for example. It reflects the address at registration, not the current home.

**Why is 111.111.111-11 rejected when the arithmetic works?**  
The 10 runs of identical digits satisfy the formula but are not issued, and most forms reject them. The tool flags them as invalid with that reason.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/brazil-cpf-validator
- Français: https://kristools.com/fr/calculator/verifier-un-cpf-bresil
- Español: https://kristools.com/es/calculator/validar-cpf-de-brasil
- Deutsch: https://kristools.com/de/calculator/cpf-brasilien-pruefen
- Português: https://kristools.com/pt/calculator/validar-cpf-brasil
- Italiano: https://kristools.com/it/calculator/verificare-un-cpf-brasile

[Back to the catalog](../../../catalog/practical-life.md)
