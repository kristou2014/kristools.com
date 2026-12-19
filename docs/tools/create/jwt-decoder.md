# JWT Decoder: Read Header, Payload and Expiry Date

**Names in other languages**  
Français: Décodeur JWT : lire header, payload et expiration  
Español: Decodificador JWT: lea header, payload y expiración  
Deutsch: JWT Decoder: Header, Payload und Ablaufdatum lesen  
Português: Decodificador de JWT: ler header, payload e expiração  
Italiano: Decoder JWT: leggere header, payload e scadenza

## What it does

Paste a JWT to view its header and payload as JSON, the iat and exp dates, and whether the token has expired.

A JWT (RFC 7519) is three Base64URL segments separated by dots: header, payload and signature. The tool decodes the first two into JSON, converts the iat and exp dates and tells you whether the token has expired; it does not verify the signature, which requires the secret or public key on the server side.

## How to use it

1. It splits the token on dots and requires exactly 3 segments; a 5-segment encrypted JWE is rejected.
2. It turns - and _ back into + and /, pads with = and decodes as UTF-8.
3. It parses header and payload with JSON.parse and shows the algorithm (alg) and type (typ).
4. It converts iat and exp (seconds since 1 January 1970) into local dates and compares exp with your device's clock.

## Example

The header declares alg HS256 and typ JWT. The payload holds sub, name (Jean Dupont), admin, iss and two dates: iat = 1516239022, i.e. 18 January 2018 at 01:30 UTC, and exp = 1781623922, i.e. 16 June 2026 at 15:32 UTC. Checked on 14 October 2026, the token shows **Expired**, about 120 days ago. The signature is displayed as-is, unchecked.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/jwt-decoder
- Français: https://kristools.com/fr/calculator/decodeur-jwt
- Español: https://kristools.com/es/calculator/decodificador-jwt
- Deutsch: https://kristools.com/de/calculator/jwt-decoder
- Português: https://kristools.com/pt/calculator/decodificador-de-jwt
- Italiano: https://kristools.com/it/calculator/decoder-jwt

[Back to the catalog](../../../catalog/create.md)
