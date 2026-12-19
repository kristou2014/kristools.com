# Generator Size Calculator: Running and Starting Watts, kVA

**Names in other languages**  
Français: Calcul puissance groupe électrogène : kW, kVA et démarrage  
Español: Calcular la potencia de un generador eléctrico: kW y kVA  
Deutsch: Notstromaggregat berechnen: kW, kVA und Anlaufleistung  
Português: Cálculo de potência de gerador: kW, kVA e partida  
Italiano: Calcolo potenza gruppo elettrogeno: kW, kVA e spunto

## What it does

Size a generator in watts and kVA from your appliance list, with motor starting surges, power factor, a reserve margin and the best start order.

Add up the rated watts of everything that will run together and add a margin: that is the continuous output. The generator must also absorb the surge of the largest motor, started last. Divide kW by the power factor (0.8 on most datasheets) to get kVA. A fridge, a freezer, a 750 W sump pump and some lights need about 2 kVA continuous and 3.5 kVA at start-up.

## How to use it

1. Open the tool: [Generator Size Calculator: Running and Starting Watts, kVA](https://kristools.com/calculator/generator-size-calculator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

Fridge 150 W (× 2), freezer 150 W (× 2), sump pump 750 W (× 3), boiler 120 W, six 10 W LEDs and a 40 W router: 1,270 W running. With a 25% margin: 1,588 W, or 1.98 kVA at cos φ 0.8. The pump, started last, adds 2 × 750 = 1,500 W: a 2,770 W peak, or 3.46 kVA. Starting everything at once would reach 3,070 W.

## Common questions

**What size generator do I need for a house?**  
For outage essentials (fridge, freezer, boiler, lights, router), the default example gives 1.27 kW running, 1.98 kVA continuous and 3.46 kVA with a pump surge. Each heating appliance adds 1,500 to 2,000 W according to the BBK. For a whole house, the BBK advises having an electrician size the system from the appliances used at the same time.

**How do I convert kW to kVA?**  
kVA = kW ÷ cos φ. Generators are usually rated at cos φ 0.8, so 4 kW equals 5 kVA. An inverter generator rated at cos φ 1 shows the same figure in kW and kVA.

**Why start the largest motor last?**  
The generator then only has to supply one surge on top of the loads already running. In the default example the peak drops to 2,770 W instead of 3,070 W when everything starts together.

## Links

Universe: [Home, garden and farming](https://kristools.com/category/home-nature) · Theme: [Energy and home](https://kristools.com/category/ecology)

- English: https://kristools.com/calculator/generator-size-calculator
- Français: https://kristools.com/fr/calculator/calcul-puissance-groupe-electrogene
- Español: https://kristools.com/es/calculator/calcular-potencia-generador-electrico
- Deutsch: https://kristools.com/de/calculator/notstromaggregat-berechnen
- Português: https://kristools.com/pt/calculator/calculo-potencia-gerador
- Italiano: https://kristools.com/it/calculator/calcolo-potenza-gruppo-elettrogeno

[Back to the catalog](../../../catalog/home-nature.md)
