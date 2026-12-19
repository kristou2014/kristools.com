# Password Generator: Strong Random Passwords

**Names in other languages**  
Français: Générateur de mot de passe sécurisé et aléatoire  
Español: Generador de contraseñas seguras y aleatorias  
Deutsch: Passwort-Generator: sichere Zufallspasswörter erstellen  
Português: Gerador de senha forte, segura e aleatória  
Italiano: Generatore di password sicure e casuali

## What it does

Choose length and character types: each password is drawn with your browser's cryptographic random generator.

The generator draws each character with crypto.getRandomValues, the browser's cryptographic randomness source, from an alphabet of 91 signs when all four types are ticked. A 16-character password then carries 104 bits of entropy; at least 13 characters are needed to exceed the 80 bits the French CNIL asks for a password used alone.

## How to use it

1. Open the tool: [Password Generator: Strong Random Passwords](https://kristools.com/calculator/password-generator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Common questions

**Are generated passwords saved on your servers?**  
No, never. Generation is performed entirely in your browser using cryptographic random number generators. No passwords ever leave your device.

**What is the recommended password length?**  
We recommend at least 16 characters mixing uppercase, lowercase, numbers, and special symbols.

**Does the generator use cryptographic randomness?**  
Yes. Each character comes from a 32-bit random number supplied by crypto.getRandomValues, the browser's cryptographic source, not from Math.random. The number is reduced to the alphabet size with a modulo, which creates a bias of about 2 × 10^-8, with no practical effect.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [ID numbers and checks](https://kristools.com/category/id-numbers)

- English: https://kristools.com/calculator/password-generator
- Français: https://kristools.com/fr/calculator/generateur-de-mot-de-passe
- Español: https://kristools.com/es/calculator/generador-de-contrasenas
- Deutsch: https://kristools.com/de/calculator/passwort-generator
- Português: https://kristools.com/pt/calculator/gerador-de-senha
- Italiano: https://kristools.com/it/calculator/generatore-di-password

[Back to the catalog](../../../catalog/practical-life.md)
