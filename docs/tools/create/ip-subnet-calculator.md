# IP Subnet Calculator: IPv4 CIDR Mask, Host Range, Wildcard

**Names in other languages**  
Français: Calculateur réseau IPv4 : masque de sous-réseau, CIDR, hôtes  
Español: Calculadora de subredes IP: máscara de subred CIDR y hosts  
Deutsch: Subnetzrechner: IPv4-Subnetzmaske, CIDR, Hosts, Wildcard  
Português: Calculadora IPv4: máscara de sub-rede, CIDR e hosts  
Italiano: Calcolatore rete IPv4: subnet mask, CIDR e host

## What it does

Enter an IPv4 address and CIDR prefix to get network and broadcast addresses, usable host range, subnet and wildcard masks, binary, class and type.

The network address is a bitwise AND of the IP address and the mask; the broadcast address sets every host bit to 1. A /n prefix holds 2^(32−n) addresses, 2 of them reserved up to /30. The tool also tells you whether the address is private (RFC 1918), loopback, link-local or public, and shows the mask in binary and hexadecimal.

## How to use it

1. Open the tool: [IP Subnet Calculator: IPv4 CIDR Mask, Host Range, Wildcard](https://kristools.com/calculator/ip-subnet-calculator). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

For 172.20.45.10/20 the mask is 255.255.240.0, i.e. 0xFFFFF000 (11111111.11111111.11110000.00000000). The network is 172.20.32.0 and the broadcast 172.20.47.255: 4,096 addresses, 4,094 of them hosts, from 172.20.32.1 to 172.20.47.254. First octet 172: historical class B. The second octet, 20, lies between 16 and 31, so the address is private, in 172.16.0.0/12. With /31, 10.0.0.6 gives the pair 10.0.0.6 and 10.0.0.7, both usable.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/ip-subnet-calculator
- Français: https://kristools.com/fr/calculator/calculateur-reseau-ipv4
- Español: https://kristools.com/es/calculator/calculadora-de-subredes-ip
- Deutsch: https://kristools.com/de/calculator/subnetzrechner
- Português: https://kristools.com/pt/calculator/calculadora-de-rede-ipv4-e-mascara-de-sub-rede
- Italiano: https://kristools.com/it/calculator/calcolatore-rete-ipv4-e-subnet-mask

[Back to the catalog](../../../catalog/create.md)
