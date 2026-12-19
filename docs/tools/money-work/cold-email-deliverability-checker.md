# Cold Email Deliverability Checker: Spam Words and Warmup

**Names in other languages**  
Français: Délivrabilité cold email : score spam et plan de warmup  
Español: Auditor de entregabilidad Cold email, palabras spam y Warmup  
Deutsch: Cold-Email-Zustellbarkeit prüfen: Spam-Wörter und Warmup  
Português: Entregabilidade de cold email: score de spam e warmup  
Italiano: Deliverability cold email: punteggio spam e warmup

## What it does

Audit DNS records (SPF, DKIM, DMARC), detect inbox spam trigger words, and build a safe 4-week sending ramp-up schedule.

The tool gives a score out of 100: a 30-point base, plus 15 points each for SPF, DKIM, DMARC and continuous warmup and 10 for a custom tracking domain, minus 8 points for each risky phrase found in your message. It also plans a 4-week ramp-up: 5, 12, then 22 sends per inbox per day before the target pace.

## How to use it

1. Open the tool: [Cold Email Deliverability Checker: Spam Words and Warmup](https://kristools.com/calculator/cold-email-deliverability-checker). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

Three inboxes at 35 sends a day, with SPF, DKIM, DMARC and warmup ticked but no tracking domain: 90 points before the text is analysed. A message containing “free” and “urgent” with three exclamation marks loses 2 × 8 + 8 = 24 points and drops to 66, in the Promotions zone. The schedule gives 15, 36 and then 66 sends a day for the fleet during the first three weeks, then 105 a day, or 2,310 emails over 22 working days.

## Links

Universe: [Money and work](https://kristools.com/category/money-work) · Theme: [Business and freelance](https://kristools.com/category/business)

- English: https://kristools.com/calculator/cold-email-deliverability-checker
- Français: https://kristools.com/fr/calculator/delivrabilite-cold-email
- Español: https://kristools.com/es/calculator/entregabilidad-cold-email
- Deutsch: https://kristools.com/de/calculator/cold-email-zustellbarkeit-pruefen
- Português: https://kristools.com/pt/calculator/entregabilidade-de-cold-email
- Italiano: https://kristools.com/it/calculator/deliverability-cold-email

[Back to the catalog](../../../catalog/money-work.md)
