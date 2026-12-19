# CSS browser compatibility: Chrome, Safari, Firefox, Edge

**Names in other languages**  
Français: Compatibilité CSS navigateur : Chrome, Safari, Firefox, Edge  
Español: Compatibilidad CSS por navegador: Chrome, Safari, Firefox  
Deutsch: CSS Browser-Kompatibilität prüfen: Chrome, Safari, Firefox  
Português: Compatibilidade CSS: Chrome, Safari, Firefox e Edge  
Italiano: Compatibilità CSS: Chrome, Safari, Firefox ed Edge

## What it does

Search a CSS property or web API: global share of supporting browsers and the first Chrome, Safari, Firefox and Edge version, from caniuse.

caniuse publishes, for more than 550 CSS, HTML and JavaScript features, the support status of every browser version and the global share of users who can use them. A feature supported by more than 95% of browsers in use, such as :has() (95.9% on 14/10/2026), is usually used without a fallback unless your audience is unusual.

## How to use it

1. Open the tool: [CSS browser compatibility: Chrome, Safari, Firefox, Edge](https://kristools.com/calculator/css-browser-compatibility). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

For :has(), on 14/10/2026: 95.91% full support; Chrome and Edge since version 105, Firefox since 121, Safari since 15.4. For flexbox, Chrome shows 29: versions 21 to 28 required the -webkit- prefix, which the tool counts separately.

## Common questions

**At what percentage can I use a CSS property?**  
There is no official threshold. Many teams aim for around 95% global support, or check their own audience statistics. Below that, plan a fallback with &#64;supports.

**What does partial support mean on caniuse?**  
The browser handles only part of the feature: some values, a different behaviour or a known bug. The partial percentage is added to full support in the total. The numbered notes on the caniuse page say what is missing.

**Since which Safari version is :has() supported?**  
According to caniuse, Safari supports :has() since version 15.4 (March 2022), on both macOS and iOS. Chrome and Edge support it since 105, Firefox since 121.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/css-browser-compatibility
- Français: https://kristools.com/fr/calculator/compatibilite-css-navigateur
- Español: https://kristools.com/es/calculator/compatibilidad-css-por-navegador
- Deutsch: https://kristools.com/de/calculator/css-browser-kompatibilitaet-pruefen
- Português: https://kristools.com/pt/calculator/compatibilidade-css-do-navegador
- Italiano: https://kristools.com/it/calculator/compatibilita-css-browser

[Back to the catalog](../../../catalog/create.md)
