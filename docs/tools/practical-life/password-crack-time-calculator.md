# Password Crack Time Calculator and Entropy Checker

**Names in other languages**  
Français: Temps de craquage d'un mot de passe et calcul d'entropie  
Español: Tiempo para descifrar una contraseña y cálculo de entropía  
Deutsch: Passwort-Knackzeit und Entropie berechnen  
Português: Tempo para quebrar uma senha e cálculo de entropia  
Italiano: Tempo per violare una password e calcolo dell'entropia

## What it does

Test a password: entropy in bits, brute-force crack time on GPUs (including an RTX 4090) and a passphrase generator worth about 86 bits.

Brute-force cracking time is the number of combinations (alphabet size to the power of length) divided by guesses per second. The tool searches the whole space at two assumed rates, 10 billion and 100 trillion guesses per second: an 8-character password mixing all 4 character types lasts about 8 days in the first case and one minute in the second. It also shows an average time for a fast hash (MD5, NTLM) attacked by one or eight RTX 4090 cards.

## How to use it

1. Open the tool: [Password Crack Time Calculator and Entropy Checker](https://kristools.com/calculator/password-crack-time-calculator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

- Paris2024: 9 characters, alphabet of 62, 54 bits. 62^9 = 1.35 × 10^16 combinations: 16 days at 10 billion guesses per second, 2 minutes at 100 trillion.
- motdepasse: 47 bits, 4 hours at the first rate. A dictionary attack would find it much sooner; the tool does not spot common words.
- K3ep$ecure2026! (default): 15 characters, alphabet of 95, 99 bits, rated ultra secure.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/password-crack-time-calculator
- Français: https://kristools.com/fr/calculator/craquage-un-mot-de-passe
- Español: https://kristools.com/es/calculator/tiempo-para-descifrar-una-contrasena
- Deutsch: https://kristools.com/de/calculator/passwort-knackzeit
- Português: https://kristools.com/pt/calculator/tempo-para-quebrar-senha
- Italiano: https://kristools.com/it/calculator/violare-una-password

[Back to the catalog](../../../catalog/practical-life.md)
