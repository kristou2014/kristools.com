# Chess stats: Chess.com and Lichess player ratings

**Names in other languages**  
Français: Stats échecs : statistiques Chess.com et Lichess d'un joueur  
Español: Estadísticas de ajedrez: puntuación en Chess.com y Lichess  
Deutsch: Schach-Statistik: Wertung auf Chess.com und Lichess  
Português: Stats de xadrez: estatísticas Chess.com e Lichess  
Italiano: Statistiche scacchi: giocatore Chess.com e Lichess

## What it does

Enter a Chess.com or Lichess username: rating per time control (bullet, blitz, rapid), wins, draws and losses, win rate and a 12-month rating chart.

Chess.com and Lichess keep a separate rating for each time control (bullet, blitz, rapid…), calculated with the Glicko system on Chess.com and Glicko-2 on Lichess: each rating comes with a rating deviation (RD) that measures how reliable it is. The tool reads these figures from the public APIs of both sites and charts the rating over the last 12 months.

## How to use it

1. Open the tool: [Chess stats: Chess.com and Lichess player ratings](https://kristools.com/calculator/chess-com-stats). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

On 14/10/2026 the Chess.com account hikaru showed 35,952 blitz wins, 4,371 draws and 5,536 losses, or 45,859 games. Win rate: 35,952 ÷ 45,859 = 78.4%. His blitz rating was 3,479 with an RD of 35: a low RD means the rating is considered reliable; it rises for a new player or one who has not played for a while, whose rating then moves more. According to his archives, he ended September 2026 at 3,450 in blitz and 3,391 in bullet.

On 22/10/2026 the Lichess account DrNykterstein had 7,212 wins, 834 draws and 2,409 losses out of 10,455 games, a win rate of 7,212 ÷ 10,455 = 69.0%. From November 2025 to October 2026 his bullet rating went from 3,233 to 3,263, a change of +30.

In September 2026, hikaru's archive holds 507 rated games with a recognized opening (two more are marked "Undefined"). As White, his most played family is the Nimzowitsch-Larsen Attack: 39 games, 36 wins, 2 draws and 1 loss, a win rate of 36 ÷ 39 = 92.3%. As Black, it is the Sicilian Defense: 58 games, 51 wins, 3 draws and 4 losses, or 51 ÷ 58 = 87.9%.

## Common questions

**Is a Chess.com rating the same as FIDE Elo?**  
No. Chess.com uses the Glicko system, computed on its own players and time controls, while FIDE Elo is computed from games in rated tournaments. One number does not convert into the other, and only the FIDE rating counts for official titles.

**What does RD next to my rating mean?**  
RD (rating deviation) measures the uncertainty of a Glicko rating. A new account starts with a high RD, hence big swings in the first games; RD also rises again after a long break. The lower it gets, the fewer points are won or lost per game.

**Why is my rating not updated yet?**  
The Chess.com public API is served through a cache: according to its documentation, a request repeated too quickly may get the cached version. A game played a few minutes ago may therefore be missing; your profile page on Chess.com is the live reference.

## Links

Universe: [Play](https://kristools.com/category/play) · Theme: [Games and pastimes](https://kristools.com/category/games)

- English: https://kristools.com/calculator/chess-com-stats
- Français: https://kristools.com/fr/calculator/stats-chess-com
- Español: https://kristools.com/es/calculator/estadisticas-de-chess-com
- Deutsch: https://kristools.com/de/calculator/chess-com-statistik
- Português: https://kristools.com/pt/calculator/stats-de-xadrez-chess-com-e-lichess
- Italiano: https://kristools.com/it/calculator/statistiche-scacchi-chess-com-e-lichess

[Back to the catalog](../../../catalog/play.md)
