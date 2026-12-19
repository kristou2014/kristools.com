# PyPI package version lookup: Python version, dependencies

**Names in other languages**  
Français: Version d'un paquet PyPI : Python requis et dépendances  
Español: Versión de un paquete PyPI: Python requerido y dependencias  
Deutsch: PyPI-Paket Version prüfen: Python-Version und Abhängigkeiten  
Português: Versão de um pacote PyPI: Python exigido e dependências  
Italiano: Versione pacchetto PyPI: Python richiesto e dipendenze

## What it does

Type a Python package name to see its latest PyPI version, required Python version, license, dependencies and release date, read live.

PyPI publishes a public JSON file for every package (pypi.org/pypi/name/json) with the latest version, the Requires-Python constraint and the declared dependencies. This tool reads that file live: if your interpreter does not meet Requires-Python (for example ≥ 3.10), pip will install an older release or fail.

## How to use it

1. Open the tool: [PyPI package version lookup: Python version, dependencies](https://kristools.com/calculator/pypi-package-version). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

As of 14/10/2026, **requests** is at version 2.34.2, requires Python ≥ 3.10, is Apache-2.0 licensed and declares 4 required dependencies (charset_normalizer, idna, urllib3, certifi) plus 2 optional ones. On Python 3.9, pip stops at the last compatible release.

## Common questions

**How do I find the latest version of a Python package?**  
The latest version is the info.version field of the PyPI JSON API at pypi.org/pypi/name/json. On the command line, pip index versions name gives the same information. The tool shows it with its release date.

**What does Requires-Python ≥ 3.10 mean?**  
It is the constraint declared by the maintainers: the release only installs on Python 3.10 or newer. On an older interpreter, pip automatically picks the latest compatible release, or fails if none is compatible.

**Why are some dependencies marked as extra?**  
They are optional dependencies, installed only when you request the matching extra, for example pip install requests[socks]. Without it, pip installs only the required dependencies.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/pypi-package-version
- Français: https://kristools.com/fr/calculator/version-un-paquet-pypi
- Español: https://kristools.com/es/calculator/version-de-un-paquete-pypi
- Deutsch: https://kristools.com/de/calculator/pypi-paket-version-pruefen
- Português: https://kristools.com/pt/calculator/versao-de-um-pacote-pypi
- Italiano: https://kristools.com/it/calculator/versione-di-un-pacchetto-pypi

[Back to the catalog](../../../catalog/create.md)
