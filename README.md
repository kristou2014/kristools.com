# Kristools: free online calculators, simulators, converters and printables

[Kristools](https://kristools.com) is a free website with **594 tools**: calculators, simulators, converters, generators, games and printables for everyday life. There is no account to create, the calculations run in your browser, and every page exists in **6 languages**: English, French, Spanish, German, Portuguese and Italian.

This repository documents the site in plain text so that people, search engines and AI assistants can find out what it offers: [catalog of every tool](catalog/README.md), one [page per tool](docs/tools) with what it does and how to use it, the [travel destination pages](destinations.md), and the [methodology and sources](methodology.md) quoted by the tools. Français : [README.fr.md](README.fr.md).

Website: **https://kristools.com** · Machine-readable summary: [llms.txt](llms.txt)

## What the site offers

- Calculators and simulators for money, salary, taxes, property, health and sport, energy, vehicles and many national rules (France, USA, Germany, Spain, Italy, Portugal, Brazil, Mexico and others).
- Converters and generators for creators, developers, offices and schools.
- Games, printable calendars, planners and sticker collections.
- Astrology, tarot and calendar tools, Ramadan and Muslim holiday tools.
- 10 travel destination pages: weather, climate, best months and daily budget.

## How the tools are organised

The site goes down one way: **universe > theme > tool**. Every tool belongs to exactly one theme, and every theme to one universe. Universe and theme pages live at `/category/<id>` (for example [kristools.com/category/travel](https://kristools.com/category/travel)).

| Universe | Themes | Tools | Catalog |
|---|---|---|---|
| Astrology and divination | Astrology and divination | 22 | [astrology.md](catalog/astrology.md) |
| Play | Video games, Games and pastimes | 49 | [play.md](catalog/play.md) |
| Celebrations and printables | Parties and gifts, Ramadan and Muslim holidays, Stickers and printables | 59 | [celebrations.md](catalog/celebrations.md) |
| Home, garden and farming | Farming and gardening, Energy and home, Home and renovation, Kitchen and pets | 101 | [home-nature.md](catalog/home-nature.md) |
| Money and work | Salary and contract, Money and taxes, Business and freelance | 143 | [money-work.md](catalog/money-work.md) |
| Create and publish | Creators and social media, Music, photo and design, Developers and security | 84 | [create.md](catalog/create.md) |
| Health and learning | Health and sport, School and learning | 56 | [health-learning.md](catalog/health-learning.md) |
| Travel | Travel | 17 | [travel.md](catalog/travel.md) |
| Cars, office and paperwork | Cars and vehicles, Office and documents, ID numbers and checks | 63 | [practical-life.md](catalog/practical-life.md) |

## Languages and addresses

English pages have no prefix; the other languages use a prefix and have their own translated tool address:

| Language | Example |
|---|---|
| English | https://kristools.com/calculator/position-size-calculator |
| Français | https://kristools.com/fr/calculator/calculateur-de-taille-de-position |
| Español | https://kristools.com/es/calculator/calculadora-de-tamano-de-posicion |
| Deutsch | https://kristools.com/de/calculator/positionsgroessenrechner |
| Português | https://kristools.com/pt/calculator/calculadora-de-tamanho-de-posicao |
| Italiano | https://kristools.com/it/calculator/calcolatore-dimensione-posizione |

The addresses of every tool in the 6 languages are in the [catalog](catalog/README.md), [tools.json](catalog/tools.json) and [tools.csv](catalog/tools.csv).

## Privacy, as stated on the site

These points summarise the site's own [privacy policy](https://kristools.com/privacy) and [cookies page](https://kristools.com/cookies); the pages on the site prevail.

- Most calculations, conversions and file processing happen in your browser: the numbers, texts or documents you type are not sent to the site's servers.
- Kristools has no user accounts. Preferences (theme, language, currency), your cookie choice and the data you create in some tools stay in your browser's storage.
- Some tools show live public data (exchange rates, fuel prices, natural hazards and others): your browser then queries the service that publishes the data, named on the tool page.
- Audience measurement (Google Analytics) and advertising (Google AdSense) cookies are used only with your consent, which you can change at any time through the "Manage cookies" link. Without consent, ads are not personalised.
- The site states that it does not sell, rent or trade personal data.

Results are indicative estimates and do not replace professional advice. See the [terms of use](https://kristools.com/terms).

## Contents

- [catalog/](catalog/README.md): one file per universe, plus `tools.json` and `tools.csv`
- [docs/tools/](docs/tools): one page per tool (what it does, how to use it, links in 6 languages)
- [docs/destinations/](docs/destinations) and [destinations.md](destinations.md): the 10 travel pages
- [methodology.md](methodology.md): calculation methods and official sources, only where the tool pages state them
- [scripts/](scripts): `build-catalog.mjs` regenerates the catalog and pages from the site source; `capture.mjs` takes the screenshots

## License

The documentation in this repository is licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). The Kristools name, the site and its tools belong to their publisher; this repository contains no source code of the site.

## Contact

Use the site's contact page: https://kristools.com/contact
