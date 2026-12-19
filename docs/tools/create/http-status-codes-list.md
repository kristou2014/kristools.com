# HTTP status codes list: every 1xx to 5xx code explained

**Names in other languages**  
Français: Codes HTTP : liste des codes de statut 1xx à 5xx expliqués  
Español: Códigos de estado HTTP: lista de 1xx a 5xx y su significado  
Deutsch: HTTP-Statuscodes: Liste aller Codes 1xx bis 5xx erklärt  
Português: Códigos de status HTTP: lista de 1xx a 5xx explicada  
Italiano: Codici di stato HTTP: elenco da 1xx a 5xx spiegati

## What it does

All 63 HTTP status codes registered with IANA (200, 301, 404, 500…) with their official name, a plain explanation and a link to the RFC.

An HTTP status code is a three-digit number whose first digit gives the class: 1xx informational, 2xx success, 3xx redirection, 4xx client error, 5xx server error. RFC 9110 (June 2022) defines most of them; the rest come from specialised RFCs (WebDAV, rate limiting, legal reasons).

## How to use it

1. Open the tool: [HTTP status codes list: every 1xx to 5xx code explained](https://kristools.com/calculator/http-status-codes-list). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

A form submitted with POST that answers 303 to /thanks avoids a double submission if the user reloads. An API replying 429 with Retry-After: 60 asks you to wait 60 seconds.

418 comes from an April Fools' RFC (2324); RFC 9110 reserves it so that it is never reassigned.

## Common questions

**What is the difference between a 401 and a 403 error?**  
401 means the request is not authenticated: credentials missing, expired or wrong, and the response carries a WWW-Authenticate header. 403 means the server knows who you are but refuses access. Logging in again can fix a 401, rarely a 403.

**301 or 302 redirect: which one should I use?**  
Use 301 (or 308) for a permanent move, such as a domain change: search engines carry the old address over to the new one. Use 302 (or 307) for a temporary redirect. 307 and 308 also guarantee that the method, for example POST, is kept.

**What does a 500 error mean?**  
It is an internal server error with no further detail: an unhandled exception, an unreachable database or a misconfiguration. The problem is on the server side; visitors can only retry. The server logs show the exact cause.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/http-status-codes-list
- Français: https://kristools.com/fr/calculator/codes-http
- Español: https://kristools.com/es/calculator/codigos-de-estado-http
- Deutsch: https://kristools.com/de/calculator/http-statuscodes
- Português: https://kristools.com/pt/calculator/codigos-http
- Italiano: https://kristools.com/it/calculator/codici-http

[Back to the catalog](../../../catalog/create.md)
