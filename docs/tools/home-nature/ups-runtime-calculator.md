# UPS Runtime Calculator: Battery Backup Time and VA Sizing

**Names in other languages**  
Français: Calculateur d'autonomie onduleur UPS & dimensionnement VA  
Español: Calculadora de autonomía de UPS (SAI) y potencia en VA  
Deutsch: USV Laufzeit berechnen: Akku-Pufferzeit und VA-Leistung  
Português: Autonomia de nobreak (UPS): calculadora e potência VA  
Italiano: Calcolo autonomia gruppo di continuità (UPS) e VA

## What it does

Estimate blackout backup duration in minutes for connected hardware (PC, NAS, router) and compute recommended VA capacity.

UPS runtime is battery capacity (Wh) × efficiency ÷ connected load (W) × 60, in minutes. With 216 Wh and 223 W of IT equipment, the tool returns about 49 minutes. The usable output of the UPS is its VA rating × 0.65.

## How to use it

1. Open the tool: [UPS Runtime Calculator: Battery Backup Time and VA Sizing](https://kristools.com/calculator/ups-runtime-calculator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

An office PC (90 W), two 27-inch monitors (2 × 35 W), a fibre gateway (18 W) and a NAS (45 W) draw 223 W. On a 1,500 VA UPS (975 usable watts), the load is 22.9%, so efficiency stays at 85%. With a 216 Wh battery, runtime is 216 × 0.85 ÷ 223 × 60 ≈ 49.4 minutes. The smallest recommended unit is 429 VA. The same equipment on a 650 VA model (84 Wh) reaches 52.8% load and drops to 17.3 minutes.

## Links

Universe: [Home, garden and farming](https://kristools.com/category/home-nature) · Theme: [Energy and home](https://kristools.com/category/ecology)

- English: https://kristools.com/calculator/ups-runtime-calculator
- Français: https://kristools.com/fr/calculator/calculateur-autonomie-onduleur
- Español: https://kristools.com/es/calculator/calculadora-de-autonomia-de-ups
- Deutsch: https://kristools.com/de/calculator/usv-laufzeit-berechnen
- Português: https://kristools.com/pt/calculator/calculadora-de-autonomia-de-nobreak
- Italiano: https://kristools.com/it/calculator/calcolo-autonomia-ups

[Back to the catalog](../../../catalog/home-nature.md)
