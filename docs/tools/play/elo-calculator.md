# Elo Calculator: Rating Change and Win Probability

**Names in other languages**  
Français: Calculateur Elo : points gagnés et probabilité de victoire  
Español: Calculadora de Elo: puntos y probabilidad de victoria  
Deutsch: Elo Rechner: Punkteänderung und Gewinnwahrscheinlichkeit  
Português: Calculadora Elo: pontos e probabilidade de vitória  
Italiano: Calcolo Elo: punti e probabilità di vittoria

## What it does

Compute Elo point shifts for wins, draws, and losses using the Elo expected-score formula and estimate your expected match win rate.

A player’s expected score is 1 / (1 + 10^((opponent rating − player rating) / 400)), and the rating change is K × (result − expected score). At 1500 against 1600 the expected score is 36.0%; with K = 20, the default, a win gains 13 points and a loss costs 7.

## How to use it

1. Open the tool: [Elo Calculator: Rating Change and Win Probability](https://kristools.com/calculator/elo-calculator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

A 1500 player against a 1600 opponent: E = 1 / (1 + 10^0.25) = 0.3599. With K = 20 (the default): win +13, draw +3, loss −7. With K = 32: +20, +4 and −12. Against a 2000 player, E falls to 5.3% and a win earns +19 with K = 20 (+30 with K = 32).

## Links

Universe: [Play](https://kristools.com/category/play) · Theme: [Video games](https://kristools.com/category/gaming)

- English: https://kristools.com/calculator/elo-calculator
- Français: https://kristools.com/fr/calculator/calculateur-elo
- Español: https://kristools.com/es/calculator/calculadora-de-elo
- Deutsch: https://kristools.com/de/calculator/elo-rechner
- Português: https://kristools.com/pt/calculator/calculadora-elo
- Italiano: https://kristools.com/it/calculator/calcolatore-elo

[Back to the catalog](../../../catalog/play.md)
