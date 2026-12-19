# Spin the wheel: random name picker with a fair draw

**Names in other languages**  
Français: Roue aléatoire : tirage au sort de noms sans biais  
Español: Ruleta aleatoria: sorteo de nombres sin sesgo  
Deutsch: Glücksrad drehen: Namen fair und zufällig auslosen  
Português: Roleta aleatória: sorteio de nomes sem viés  
Italiano: Ruota casuale: estrazione di nomi a sorte senza bias

## What it does

Type a list of names and spin the wheel: the browser's cryptographic generator picks the winner, with a draw history and an option to remove each winner.

Every slice of the wheel has the same probability, 1 divided by the number of names: 12.5% with 8 names. The winner is drawn with crypto.getRandomValues before the wheel turns; the animation simply stops on it.

## How to use it

1. Open the tool: [Spin the wheel: random name picker with a fair draw](https://kristools.com/calculator/spin-the-wheel). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

232 = 4,294,967,296 and 4,294,967,296 mod 7 = 4. The limit is therefore 4,294,967,292: the 4 values above it are drawn again, which happens about 9 times in 10 billion. Without this rejection, slices 0 to 3 would get 613,566,757 values each and slices 4 to 6 only 613,566,756. The gap is tiny, and the tool removes it anyway. Each name has a 1 in 7 chance, or 14.29%.

## Common questions

**Is the random wheel really fair?**  
Yes: every slice has a probability of 1 in n, which is 12.5% with 8 names. The draw uses crypto.getRandomValues and rejects values above the last multiple of n, which removes modulo bias.

**Does the result depend on where the wheel stops?**  
No, it works the other way round: the winner is drawn when you click, then the rotation is computed to stop on that slice. Speed, duration and screen size have no effect on the result.

**How do I remove the winner after each spin?**  
Tick "Remove the winner from the list": the name leaves the wheel as soon as it is announced. With 30 students, 29 spins set a complete order with no repeats; the last name left goes last.

## Links

Universe: [Celebrations and printables](https://kristools.com/category/celebrations) · Theme: [Parties and gifts](https://kristools.com/category/parties)

- English: https://kristools.com/calculator/spin-the-wheel
- Français: https://kristools.com/fr/calculator/roue-aleatoire
- Español: https://kristools.com/es/calculator/ruleta-aleatoria
- Deutsch: https://kristools.com/de/calculator/gluecksrad-drehen
- Português: https://kristools.com/pt/calculator/roleta-aleatoria
- Italiano: https://kristools.com/it/calculator/ruota-casuale

[Back to the catalog](../../../catalog/celebrations.md)
