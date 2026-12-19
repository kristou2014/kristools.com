# Fuel Injector Size Calculator: cc/min, lb/hr, E85, Pressure

**Names in other languages**  
Français: Calcul taille injecteur : débit en cc/min et lb/h, E85  
Español: Calculadora de inyectores: caudal en cc/min y lb/h, E85  
Deutsch: Einspritzdüsen-Rechner: Düsengröße in cc/min und lb/h  
Português: Cálculo de bico injetor: vazão em cc/min e lb/h, E85  
Italiano: Calcolo portata iniettori: cc/min e lb/h, E85

## What it does

Work out the injector flow you need in cc/min and lb/hr from power, cylinder count, fuel (gasoline or E85), duty cycle and fuel pressure.

Required injector flow equals target power times brake specific fuel consumption (BSFC), divided by the number of injectors and the maximum duty cycle. Convert lb/hr to cc/min with the fuel density, then correct the flow to the pressure at which the injector is rated. A 300 hp turbo four-cylinder fed at 4 bar needs about 495 cc/min of rated flow at 3 bar (572 cc/min if it runs at 3 bar).

## How to use it

1. Open the tool: [Fuel Injector Size Calculator: cc/min, lb/hr, E85, Pressure](https://kristools.com/calculator/fuel-injector-size-calculator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

300 hp turbo four-cylinder on gasoline, BSFC 0.60, 80% maximum duty, 4 bar operating pressure: 300 × 0.60 = 180 lb/hr in total; 180 ÷ (4 × 0.8) = 56.3 lb/hr per injector at 4 bar, or 572 cc/min; at the 3 bar catalogue pressure that is 572 × √(3/4) = 495 cc/min (48.7 lb/hr).

## Common questions

**How do I convert cc/min to lb/hr?**  
Multiply cc/min by the fuel density in g/cm³ to get g/min, then divide by 7.56. With gasoline at 0.744 g/cm³, 1 lb/hr equals 10.16 cc/min, so 550 cc/min is 54.1 lb/hr. The popular 10.5 factor assumes a density of 0.72.

**What maximum duty cycle should I use?**  
DeatschWerks recommends 80% at most, which leaves headroom if fuel pressure drops or power goes up. Fuel Injector Clinic allows 90%. Beyond that the injector is close to staying open and the ECU has nothing left to add.

**How much more flow does E85 need?**  
DeatschWerks puts the BSFC increase from gasoline to E85 at 30 to 35%. An engine that needs 495 cc/min on gasoline needs roughly 615 to 635 cc/min on E85, at a density of 0.78.

## Links

Universe: [Cars, office and paperwork](https://kristools.com/category/practical-life) · Theme: [Cars and vehicles](https://kristools.com/category/vehicles)

- English: https://kristools.com/calculator/fuel-injector-size-calculator
- Français: https://kristools.com/fr/calculator/calcul-taille-injecteur
- Español: https://kristools.com/es/calculator/calculadora-de-inyectores
- Deutsch: https://kristools.com/de/calculator/einspritzduesen-rechner
- Português: https://kristools.com/pt/calculator/calculo-bico-injetor
- Italiano: https://kristools.com/it/calculator/calcolo-portata-iniettori

[Back to the catalog](../../../catalog/practical-life.md)
