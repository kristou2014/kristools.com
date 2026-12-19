# RPG Damage Calculator: Armor, Crits and Average DPS

**Names in other languages**  
Français: Calculateur de dégâts RPG : armure, critiques et DPS  
Español: Calculadora de daño RPG: armadura, críticos y DPS  
Deutsch: RPG-Schadensrechner: Rüstung, Krits und Durchschnitts-DPS  
Português: Calculadora de dano RPG: armadura, críticos e DPS  
Italiano: Calcolatore danni GdR: armatura, critici e DPS

## What it does

Enter base damage, armor, penetration and crit rate to get the real damage per hit and the expected average.

The tool applies a diminishing-returns armour reduction: reduction = effective armour / (effective armour + 500), after removing the penetration percentage. The average damage per hit weights the normal hit and the critical hit by the crit rate. With 1,500 attack, a 250% skill ratio and 400 armour with 25% penetration, a normal hit deals 2,344 points.

## How to use it

1. **Effective armour** = armour × (1 − penetration %), never below 0. Only percentage penetration is modelled, not flat penetration.
2. **Damage reduction** = effective armour / (effective armour + 500).
3. **Normal hit** = ATK × skill ratio × (1 − reduction).
4. **Critical hit** = normal hit × crit damage %. The value you enter is the total multiplier: 180% makes a crit 1.8 times the normal hit, not 2.8 times.
5. **Average damage** = normal hit × (1 − crit rate) + critical hit × crit rate, with the rate clamped between 0 and 100%.
6. **Effective HP multiplier** = 1 / (1 − reduction) = 1 + effective armour / 500.

## Example

ATK 1,500, ratio 250%, crit rate 65%, crit damage 180%, armour 400, penetration 25%. Effective armour: 300. Reduction: 300 / 800 = 37.5%. Raw damage 3,750, so 2,344 per normal hit (rounded). Crit: 2,343.75 × 1.8 = 4,219. Average: 2,343.75 × 0.35 + 4,218.75 × 0.65 = 3,563. The target takes hits as if its HP were multiplied by 1.60.

## Links

Universe: [Play](https://kristools.com/category/play) · Theme: [Video games](https://kristools.com/category/gaming)

- English: https://kristools.com/calculator/rpg-damage-calculator
- Français: https://kristools.com/fr/calculator/calculateur-de-degats-rpg
- Español: https://kristools.com/es/calculator/calculadora-de-dano-rpg
- Deutsch: https://kristools.com/de/calculator/rpg-schadensrechner
- Português: https://kristools.com/pt/calculator/calculadora-de-dano-rpg
- Italiano: https://kristools.com/it/calculator/calcolatore-danni-gdr

[Back to the catalog](../../../catalog/play.md)
