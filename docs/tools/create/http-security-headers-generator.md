# HTTP Security Headers Generator: CSP, HSTS and More

**Names in other languages**  
Français: Générateur d'en-têtes de sécurité HTTP (CSP, HSTS)  
Español: Generador de cabeceras de seguridad HTTP (CSP, HSTS)  
Deutsch: HTTP-Sicherheits-Header Generator (CSP, HSTS)  
Português: Gerador de cabeçalhos de segurança HTTP (CSP, HSTS)  
Italiano: Generatore di header di sicurezza HTTP (CSP, HSTS)

## What it does

Tick the headers you need and copy a ready-made configuration for Nginx, Express, Vercel or Apache servers.

The tool outputs a configuration block for Nginx, Express, Vercel or Apache with up to six headers: one-year HSTS with preload, a basic CSP, X-Frame-Options (DENY or SAMEORIGIN), X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin and a Permissions-Policy that turns off camera, microphone and geolocation. The values follow current specifications but are less strict than the OWASP reference list.

## How to use it

1. Open the tool: [HTTP Security Headers Generator: CSP, HSTS and More](https://kristools.com/calculator/http-security-headers-generator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

Each line looks like this; the always keyword also adds the header to error responses:

add_header X-Frame-Options "DENY" always;add_header X-Content-Type-Options "nosniff" always;

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/http-security-headers-generator
- Français: https://kristools.com/fr/calculator/generateur-en-tetes-de-securite-http
- Español: https://kristools.com/es/calculator/cabeceras-de-seguridad-http
- Deutsch: https://kristools.com/de/calculator/http-sicherheits-header-generator
- Português: https://kristools.com/pt/calculator/gerador-de-cabecalhos-de-seguranca-http
- Italiano: https://kristools.com/it/calculator/generatore-di-header-di-sicurezza-http

[Back to the catalog](../../../catalog/create.md)
