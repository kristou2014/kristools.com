# Secret Santa generator: exclusions and one link per person

**Names in other languages**  
Français: Tirage au sort Secret Santa : exclusions et un lien chacun  
Español: Sorteo amigo invisible: exclusiones y un enlace por persona  
Deutsch: Wichteln auslosen: Ausschlüsse und ein Link pro Person  
Português: Sorteio amigo secreto: exclusões e um link por pessoa  
Italiano: Sorteggio Babbo Natale segreto: esclusioni e link

## What it does

Draw who gives to whom, excluding couples and last year's pairs, then send each person a link that shows only their own recipient. No sign-up, no email.

Each participant gives a gift to one person drawn at random, never to themselves. The tool respects your exclusions, first checks that a draw is possible, and gives everyone a link that shows only their own recipient.

## How to use it

1. Enter at least 3 participants with distinct names.
2. Add exclusions. A couple is excluded both ways. Last year's draw is excluded one way: if Alice gave to Bruno, she cannot give to him again, but Bruno can give to Alice.
3. Before drawing, the tool checks that at least one draw meets every rule; if not, it says so instead of searching forever.
4. The draw uses the browser's cryptographic randomness (crypto.getRandomValues). Participants are shuffled and the first shuffle that meets every rule is kept, so each valid draw has the same chance. If there are very many exclusions, a controlled backtracking search takes over, and equal chances are then no longer guaranteed.

## Example

With 4 people and no exclusion, there are 9 draws where nobody gets themselves, each with a 1 in 9 chance (11.1%). If Alice and Bruno are a couple, only 4 remain, at 25% each. Two people in a couple cannot draw at all.

## Common questions

**How do I run a Secret Santa remotely without signing up?**  
Enter the names, run the draw, then send each person their link by message. Each link shows only the recipient of the person who opens it; no account or email is required.

**How do I stop a couple from drawing each other?**  
Add an exclusion and tick “both ways”. With 4 participants, excluding one couple cuts the possible draws from 9 to 4.

**What happens if the draw is impossible?**  
Before drawing, the tool checks that at least one draw meets every exclusion. If someone excludes everyone else, or if only 2 people who are a couple take part, it says so instead of searching forever.

## Links

Universe: [Celebrations and printables](https://kristools.com/category/celebrations) · Theme: [Parties and gifts](https://kristools.com/category/parties)

- English: https://kristools.com/calculator/secret-santa-generator
- Français: https://kristools.com/fr/calculator/tirage-au-sort-secret-santa
- Español: https://kristools.com/es/calculator/sorteo-amigo-invisible
- Deutsch: https://kristools.com/de/calculator/wichteln-auslosen
- Português: https://kristools.com/pt/calculator/sorteio-amigo-secreto
- Italiano: https://kristools.com/it/calculator/sorteggio-babbo-natale-segreto

[Back to the catalog](../../../catalog/celebrations.md)
