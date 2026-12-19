# Crop Water Requirement Calculator: ETc and Irrigation

**Names in other languages**  
Français: Besoin en eau des cultures : ETc, RFU et irrigation  
Español: Necesidades hídricas de cultivos: ETc, FAO-56 y riego  
Deutsch: Bewässerungsrechner: Pflanzen-Wasserbedarf ETc nach FAO-56  
Português: Necessidade hídrica das culturas: ETc, RFU e irrigação  
Italiano: Fabbisogno idrico delle colture: ETc, RFU e irrigazione

## What it does

Calculate crop evapotranspiration (ETc = ETP × Kc), soil readily available water (RAW), irrigation scheduling, and pumping volumes.

A crop's daily water need is its evapotranspiration ETc = ET0 × Kc, where the crop coefficient Kc depends on the species and growth stage (FAO-56 method). The tool then derives the soil's readily available water, a gross dose per pass and the pumping time: maize at mid-season with 5.5 mm of reference evapotranspiration uses 6.6 mm a day, i.e. 66 m³ per hectare.

## How to use it

1. ETc (mm/day) = ET0 × Kc. The tool's Kc, initial / mid-season / late: maize 0.40 / 1.20 / 0.60, wheat 0.35 / 1.15 / 0.30, soybean 0.40 / 1.15 / 0.50, sunflower 0.35 / 1.15 / 0.35, potato 0.50 / 1.15 / 0.75, tomato 0.60 / 1.15 / 0.80, grapevine 0.30 / 0.70 / 0.45, orchard 0.50 / 0.95 / 0.75.
2. Available water (AWC) = rooting depth × soil AWC (sand 80 mm/m, sandy loam 120, deep loam 180, clay loam 190, heavy clay 160); readily available water (RAW) = 60% of AWC.
3. Daily deficit = ETc − effective rain ÷ 7 (the rain entered is spread over a week).
4. Net dose = RAW capped at 30 mm; interval = net dose ÷ deficit; gross dose = net dose ÷ efficiency; 1 mm = 10 m³/ha; pumping time = volume ÷ flow.

## Example

Maize at mid-season, deep loam, ET0 5.5 mm/day, no rain, 80% efficiency, 15 ha, 50 m³/h pump. ETc = 5.5 × 1.20 = 6.6 mm/day. AWC = 1.0 × 180 = 180 mm; RAW = 108 mm. Net dose 30 mm, gross 37.5 mm, i.e. 375 m³/ha and **5,625 m³** for the field, in 112.5 h of pumping. Interval shown: 30 ÷ 6.6 = 4.5 days.

## Links

Universe: [Home, garden and farming](https://kristools.com/category/home-nature) · Theme: [Farming and gardening](https://kristools.com/category/agriculture)

- English: https://kristools.com/calculator/crop-water-requirement-calculator
- Français: https://kristools.com/fr/calculator/besoin-en-eau-des-cultures
- Español: https://kristools.com/es/calculator/necesidades-hidricas-de-cultivos
- Deutsch: https://kristools.com/de/calculator/bewaesserungsrechner
- Português: https://kristools.com/pt/calculator/necessidade-hidrica-das-culturas
- Italiano: https://kristools.com/it/calculator/fabbisogno-idrico-delle-colture

[Back to the catalog](../../../catalog/home-nature.md)
