# Pokémon catch rate calculator: odds per ball, Gen 3 to 9

**Names in other languages**  
Français: Taux de capture Pokémon : chance par Poké Ball (Gen III-IX)  
Español: Calculadora de captura Pokémon: probabilidad por Poké Ball  
Deutsch: Fangrate Pokémon Rechner: Fangchance pro Pokéball, Gen 3-9  
Português: Taxa de captura Pokémon por Poké Ball (Gen III-IX)  
Italiano: Tasso di cattura Pokémon per Poké Ball (Gen III-IX)

## What it does

Work out the chance of catching a Pokémon per throw by game (FireRed, Platinum… Gen 3 to 9), HP left, status and Poké Ball, plus throws for 90%.

The game combines the species catch rate (3 for Mewtwo, Lugia or Kyogre, 255 for Rattata), the HP left, the ball and the status into a modified rate a, then runs 3 or 4 shake checks. In FireRed, a sleeping Mewtwo at 1% HP has a 4.37% chance per Ultra Ball, so 52 throws for a 90% chance; from Black and White onwards the same case gives 11.88%.

## How to use it

1. Open the tool: [Pokémon catch rate calculator: odds per ball, Gen 3 to 9](https://kristools.com/calculator/pokemon-catch-rate-calculator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

Mewtwo (rate 3) in FireRed, asleep, 1% HP, Ultra Ball (×2): ⌊3 × 20 / 10⌋ = 6, then ⌊6 × 298 / 300⌋ = 5, then ×2 for sleep, so a = 10. Then b = 1,048,560 / ⌊√⌊√1,671,168⌋⌋ = 1,048,560 / 35 = 29,958 and p = (29,958 / 65,536)⁴ = 4.37%. Bulbapedia estimates about 6.2% for a paralysed legendary with almost no HP left and a Dusk Ball; the tool gives 6.25% in Gen 4 with 0% HP entered.

## Common questions

**What is the catch rate of a legendary Pokémon?**  
Mewtwo, Lugia and Kyogre have a catch rate of 3 out of 255, the lowest of any Pokémon. In FireRed, a sleeping Mewtwo at 1% HP has a 4.37% chance per Ultra Ball, so 52 throws for a 90% chance. Only the Master Ball guarantees the catch.

**Why is catching easier since Black and White?**  
From Gen 5 the chance is no longer a/255 but about (a / 1,044,480) to the power 0.75, and sleep goes from ×2 to ×2.5. The same sleeping Mewtwo at 1% HP rises from 4.37% to 11.88% per Ultra Ball, so 19 throws for 90% instead of 52.

**Sleep or paralysis: which status helps more?**  
Sleep and freeze multiply the rate by 2 in Gen 3 and 4, then by 2.5 from Gen 5. Paralysis, poison and burn give only ×1.5. Only one status counts at a time.

## Links

Universe: [Play](https://kristools.com/category/play) · Theme: [Video games](https://kristools.com/category/gaming)

- English: https://kristools.com/calculator/pokemon-catch-rate-calculator
- Français: https://kristools.com/fr/calculator/taux-de-capture-pokemon
- Español: https://kristools.com/es/calculator/calculadora-de-captura-pokemon
- Deutsch: https://kristools.com/de/calculator/fangrate-pokemon-rechner
- Português: https://kristools.com/pt/calculator/taxa-de-captura-pokemon
- Italiano: https://kristools.com/it/calculator/tasso-di-cattura-pokemon

[Back to the catalog](../../../catalog/play.md)
