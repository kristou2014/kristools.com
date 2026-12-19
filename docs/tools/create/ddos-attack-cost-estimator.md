# DDoS Attack Cost Estimator for Your Cloud Bill

**Names in other languages**  
Français: Coût d'une attaque DDoS sur votre facture cloud  
Español: Coste de un ataque DDoS en su factura cloud  
Deutsch: DDoS-Kostenrechner: was ein Angriff in der Cloud kostet  
Português: Custo de um ataque DDoS na sua fatura de nuvem  
Italiano: Costo di un attacco DDoS sulla tua fattura cloud

## What it does

Enter requests per second, duration, response size and pricing to estimate the bill for an unmitigated attack.

The bill for an unfiltered attack is made of billed requests (rate × duration, at the per-million price) and outbound volume (requests × response size, at the per-GB price). With 500 requests per second for 6 hours and 150 KB responses, that is 10.8 million requests and 1,545 GB, about $80 at Vercel Pro rates once the 10 million requests and 1 TB included each month are deducted.

## How to use it

1. Open the tool: [DDoS Attack Cost Estimator for Your Cloud Bill](https://kristools.com/calculator/ddos-attack-cost-estimator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

Default values: 500 requests per second for 6 hours, 150 KB responses. 10.8 million requests and 1,545 GB (1.51 TB). On Vercel: 0.8 million requests beyond the 10 million included ($2) + 521 GB beyond the included TB ($78) = $80. On AWS: 11 + 44 = $55. On Google Cloud: $194. Behind Cloudflare: 0.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/ddos-attack-cost-estimator
- Français: https://kristools.com/fr/calculator/cout-une-attaque-ddos
- Español: https://kristools.com/es/calculator/coste-de-un-ataque-ddos
- Deutsch: https://kristools.com/de/calculator/ddos-kostenrechner
- Português: https://kristools.com/pt/calculator/custo-de-um-ataque-ddos
- Italiano: https://kristools.com/it/calculator/costo-di-un-attacco-ddos

[Back to the catalog](../../../catalog/create.md)
