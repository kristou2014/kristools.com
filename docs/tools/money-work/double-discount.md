# Double Discount & Cumulative Promo Calculator

**Names in other languages**  
Français: Calculateur double réduction, remises cumulées & cashback  
Español: Calculadora de doble descuento: rebajas y cashback  
Deutsch: Doppelrabatt-, Mehrfach-Aktions- & Cashback-Rechner  
Português: Calculadora de desconto duplo, cupom e cashback  
Italiano: Calcolatore doppio sconto, sconti cumulati e cashback

## What it does

Calculate stacked successive discounts (e.g. 30% sale + extra 20% coupon code + cashback) avoiding common mathematical traps.

Successive discounts multiply rather than add: final price = price × (1 − r1) × (1 − r2). A 30% markdown followed by a 20% coupon gives a real reduction of 44%, not 50%. Cashback is then calculated on the amount you actually pay at checkout.

## How to use it

1. first percentage discount on the original price: price 1 = P × (1 − r1);
2. second discount on the already reduced price, either as a percentage (price 2 = price 1 × (1 − r2)) or as a fixed voucher (price 2 = price 1 − voucher, never below €0);
3. cashback on the amount paid: net cost = price 2 × (1 − c).

## Example

An item at €120, marked down 30%, with a 20% coupon and 5% cashback:

- after the markdown: 120 − 36 = €84;
- after the coupon: 84 − 16.80 = **€67.20 to pay**, a saving of €52.80 or a real discount of 44.0%;
- cashback: €3.36 credited later, for a net cost of €63.84.Simply adding the rates (−50%) would suggest €60, which is €7.20 below the real price. With a €15 voucher instead of the coupon you pay 84 − 15 = €69, or −42.5%.

## Links

Universe: [Money and work](https://kristools.com/category/money-work) · Theme: [Money and taxes](https://kristools.com/category/finance)

- English: https://kristools.com/calculator/double-discount
- Français: https://kristools.com/fr/calculator/double-reduction
- Español: https://kristools.com/es/calculator/calculadora-de-doble-descuento
- Deutsch: https://kristools.com/de/calculator/doppelrabatt
- Português: https://kristools.com/pt/calculator/desconto-duplo
- Italiano: https://kristools.com/it/calculator/doppio-sconto

[Back to the catalog](../../../catalog/money-work.md)
