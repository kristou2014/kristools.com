# French Rental Cash Flow Calculator (Net-Net, LMNP)

**Names in other languages**  
Français: Calcul du cashflow locatif net-net (LMNP, impôts, crédit)  
Español: Calculadora de cashflow de alquiler en Francia (LMNP)  
Deutsch: Mietcashflow-Rechner Frankreich (netto-netto, LMNP)  
Português: Fluxo de caixa líquido de aluguel na França (LMNP)  
Italiano: Cash flow netto di un affitto in Francia (LMNP)

## What it does

Enter rent, vacancy, charges, loan payment and LMNP tax regime to get the monthly cash flow after French tax.

Net-net cash flow is what remains each month after expenses, the loan payment and tax on rent: (rent after vacancy − expenses − loan − tax) ÷ 12. With the default values, €850 of rent and a €620 loan payment leave a monthly shortfall of about €104 under the French LMNP real regime.

## How to use it

1. Rent collected = rent × 12 − (rent × 12 ÷ 52) × vacancy weeks.
2. Expenses = property tax + landlord insurance + non-recoverable service charges × 12 + maintenance reserve (as % of rent collected). Operating income = rent collected − expenses.
3. Tax = base × (marginal rate + 18.6% social levies on furnished lettings). Micro-BIC base: 50% of rent collected. LMNP real-regime base: operating income − 45% of gross rent, floored at zero.
4. Annual cash flow = operating income − loan payments × 12 − tax, then divided by 12.

## Example

Rent of €850, 2 vacancy weeks: €10,200 − €392 = €9,808 collected. Expenses: €900 + €180 + €540 + €490 = €2,110, so operating income is €7,697. Under the real regime the base is €7,697 − €4,590 = €3,107 and tax €1,510 at a 30% marginal rate. Cash flow: €7,697 − €7,440 − €1,510 = −€1,253 a year, or **−€104 a month**. Under micro-BIC, tax rises to €2,383 and cash flow to −€177 a month.

## Links

Universe: [Home, garden and farming](https://kristools.com/category/home-nature) · Theme: [Home and renovation](https://kristools.com/category/real_estate)

- English: https://kristools.com/calculator/french-rental-cash-flow-calculator
- Français: https://kristools.com/fr/calculator/calcul-du-cashflow-locatif
- Español: https://kristools.com/es/calculator/cashflow-de-alquiler-en-francia
- Deutsch: https://kristools.com/de/calculator/mietcashflow-rechner-frankreich
- Português: https://kristools.com/pt/calculator/fluxo-de-caixa-de-aluguel
- Italiano: https://kristools.com/it/calculator/cash-flow-di-un-affitto

[Back to the catalog](../../../catalog/home-nature.md)
