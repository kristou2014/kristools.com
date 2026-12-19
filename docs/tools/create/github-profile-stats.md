# GitHub profile stats: stars, repos, followers and languages

**Names in other languages**  
Français: Statistiques GitHub d'un profil : étoiles, dépôts, langages  
Español: Estadísticas de perfil de GitHub: estrellas y lenguajes  
Deutsch: GitHub-Profil-Statistiken: Sterne, Repos, Follower, Sprachen  
Português: Estatísticas GitHub: estrelas, repositórios, linguagens  
Italiano: Statistiche profilo GitHub: stelle, repo e linguaggi

## What it does

Enter a GitHub username to see followers, public repos, total stars, most starred repos and main languages, read from the official GitHub API.

The tool queries GitHub's public REST API: first the account record (followers, public repos and gists, creation date), then its repository list, up to 100. It adds up the stars of original repositories and counts how many repositories have each language as their main language.

## How to use it

1. Open the tool: [GitHub profile stats: stars, repos, followers and languages](https://kristools.com/calculator/github-profile-stats). It runs in your browser, no account needed.
2. Fill in the fields shown on the first screen (see the screenshot above).
3. Read the result below the fields; the worked example and the questions below show what the tool expects and returns.

## Example

For torvalds on 14/10/2026: 12 public repositories, 3 of them forks. The 9 original repositories total 263,970 stars, 251,825 of them for linux; 8 have C as their main language and 1 OpenSCAD, i.e. 89% and 11%.

## Common questions

**How do I see the total number of stars on a GitHub account?**  
GitHub does not show this total on the profile. The tool adds up the star counter of each original repository (forks excluded) across the 100 most recently pushed repositories. For torvalds this gives 263,970 stars on 14/10/2026.

**How does GitHub decide a repository's language?**  
GitHub scans the files with its open-source Linguist library and picks as main language the one that makes up most of the code. The statistics update after each push to the default branch, and third-party library files can skew them. Linguist only works for repositories with fewer than 100,000 files.

**Why does the tool say “quota reached”?**  
Without authentication, the GitHub API accepts 60 requests per hour per IP address, and each lookup costs 2. On a corporate network or public Wi-Fi the IP is shared, so the quota runs out faster. The quota renews in one-hour windows.

## Links

Universe: [Create and publish](https://kristools.com/category/create) · Theme: [Developers and security](https://kristools.com/category/developers)

- English: https://kristools.com/calculator/github-profile-stats
- Français: https://kristools.com/fr/calculator/statistiques-github
- Español: https://kristools.com/es/calculator/estadisticas-de-perfil-de-github
- Deutsch: https://kristools.com/de/calculator/github-profil-statistiken
- Português: https://kristools.com/pt/calculator/estatisticas-github
- Italiano: https://kristools.com/it/calculator/statistiche-github

[Back to the catalog](../../../catalog/create.md)
