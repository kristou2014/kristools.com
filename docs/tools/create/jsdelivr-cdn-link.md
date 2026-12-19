# jsDelivr CDN link for an npm package: copy the script tag

**Names in other languages**  
Français: Lien CDN jsDelivr d'un paquet npm : balise script à copier  
Español: Enlace CDN jsDelivr de un paquete npm: etiqueta script lista  
Deutsch: jsDelivr CDN-Link für ein npm-Paket: Script-Tag kopieren  
Português: Link CDN jsDelivr de pacote npm: tag script para copiar  
Italiano: Link CDN jsDelivr di un pacchetto npm: tag script

## What it does

Enter an npm package name to get its versions and a version-pinned jsDelivr script or link tag, ready to paste into an HTML page.

Every package published on npm is served by jsDelivr at cdn.jsdelivr.net/npm/name&#64;version/file. The tool reads the version list and the main file declared by the package, then builds the script tag (and a link tag for a stylesheet) with an exact version that will not change.

## How to use it

1. Open the tool: [jsDelivr CDN link for an npm package: copy the script tag](https://kristools.com/calculator/jsdelivr-cdn-link). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

As of 14/10/2026, the latest tag of **bootstrap** points to 5.3.8. The declared files are /dist/js/bootstrap.min.js and /dist/css/bootstrap.min.css, hence cdn.jsdelivr.net/npm/[sample address]/dist/js/bootstrap.min.js in the script tag.

## Common questions

**How do I include an npm package in an HTML page without a bundler?**  
Use the address cdn.jsdelivr.net/npm/name&#64;version/file in a script tag. jsDelivr automatically serves every package published on npm, with no sign-up. The package must still ship a browser file (often in dist/ or umd/).

**Should I put the version in the jsDelivr URL?**  
Yes in production: an exact version such as [sample address] never changes. Without a version, the URL follows the latest release and a major update can break your site. A range such as &#64;5 follows minor updates.

**What is the integrity attribute (SRI)?**  
It is the cryptographic hash of the file (usually sha384): the browser rejects the file if its content does not match. It only applies to an exact version. This tool does not compute it; the package page on jsDelivr provides it.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/jsdelivr-cdn-link
- Français: https://kristools.com/fr/calculator/lien-cdn-jsdelivr
- Español: https://kristools.com/es/calculator/enlace-cdn-jsdelivr
- Deutsch: https://kristools.com/de/calculator/jsdelivr-cdn-link
- Português: https://kristools.com/pt/calculator/link-cdn-jsdelivr
- Italiano: https://kristools.com/it/calculator/link-cdn-jsdelivr

[Back to the catalog](../../../catalog/create.md)
