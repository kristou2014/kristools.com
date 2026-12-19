# Flashcard maker with spaced repetition (SM-2) and CSV import

**Names in other languages**  
Français: Flashcards à répétition espacée : paquets, SM-2 et CSV  
Español: Creador de flashcards: repetición espaciada SM-2 y CSV  
Deutsch: Karteikarten erstellen: Lernkartei mit SM-2 und CSV-Import  
Português: Criar flashcards: repetição espaçada SM-2 e importação CSV  
Italiano: Creare flashcard: ripetizione dilazionata SM-2 e CSV

## What it does

Make two-sided flashcards in decks and review each one when it is due, scheduled by the SM-2 algorithm, with keyboard shortcuts and CSV import and export.

SM-2 grades each answer from 0 to 5. A card you recall comes back after 1 day, then 6 days, then the previous interval times its easiness factor (EF, 2.5 to start); a grade below 3 sends it back to 1 day.

## How to use it

1. Open the tool: [Flashcard maker with spaced repetition (SM-2) and CSV import](https://kristools.com/calculator/flashcard-maker). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

A new card graded 5: EF 2.6, back in 1 day. Graded 5: EF 2.7, in 6 days. Graded 4: EF 2.7, in 6 × 2.7 = 16.2, so 17 days. Graded 3: EF 2.56, in 17 × 2.56 = 43.52, so 44 days. Graded 2 at the next review: back in 1 day, EF still 2.56.

## Common questions

**How does the SM-2 algorithm work?**  
Each answer gets a grade from 0 to 5. A card you recall comes back after 1 day, then 6 days, then the previous interval multiplied by its easiness factor, which starts at 2.5 and never drops below 1.3. A grade below 3 sends it back to 1 day.

**Which grade should I give a card?**  
5 for a perfect answer, 4 if it came after some hesitation, 3 if you recalled it with serious difficulty, 0 to 2 if it was wrong. A 4 keeps the easiness factor unchanged and a 3 lowers it by 0.14.

**How do I import flashcards from a spreadsheet?**  
Save a CSV file with the front in the first column and the back in the second. The separator (comma, semicolon or tab) is detected, and a file exported by this tool keeps the intervals already earned.

## Links

Universe: [Health and learning](https://kristools.com/category/health-learning) · Theme: [School and learning](https://kristools.com/category/school)

- English: https://kristools.com/calculator/flashcard-maker
- Français: https://kristools.com/fr/calculator/flashcards-repetition-espacee
- Español: https://kristools.com/es/calculator/creador-de-flashcards
- Deutsch: https://kristools.com/de/calculator/karteikarten-erstellen
- Português: https://kristools.com/pt/calculator/criar-flashcards
- Italiano: https://kristools.com/it/calculator/creare-flashcard

[Back to the catalog](../../../catalog/health-learning.md)
