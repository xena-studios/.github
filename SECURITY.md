# Security policy

This policy covers every Xena Studios repo without its own. The [plugins](https://github.com/xena-studios/plugins/blob/main/SECURITY.md), NeoSkript included, have their own.

## Reporting a vulnerability

**Don't open a public issue.** Instead, either:

- use **Security → Report a vulnerability** on the affected repo, or
- email [security@xenastudios.co](mailto:security@xenastudios.co).

Include the repo, the version or commit, steps to reproduce, and the impact.

**AnchoredSMP**, our Minecraft server, has a private repo. Email [security@anchoredsmp.net](mailto:security@anchoredsmp.net) instead, and don't test on the live server.

## What to expect

- A reply within **72 hours**
- An assessment within **7 days**
- A fix as soon as it's ready, with an advisory where the project publishes releases
- Credit, if you'd like it

## Scope

| Repo | Covers |
|---|---|
| [tools](https://github.com/xena-studios/tools) | [tools.xenastudios.co](https://tools.xenastudios.co): its pages, its server functions (status and player lookups) and its headers |
| [website](https://github.com/xena-studios/website) | [xenastudios.co](https://xenastudios.co): its pages, headers and redirects |
| [brand](https://github.com/xena-studios/brand) | The scripts that build and sync the brand assets, and [brand.xenastudios.co](https://brand.xenastudios.co) |
| [.github](https://github.com/xena-studios/.github) | The shared Renovate settings and the org's workflows |
| [orderup-pack](https://github.com/xena-studios/orderup-pack) | The published resource pack |

Out of scope: archived repos, problems in services we build on (GitHub, Cloudflare, Modrinth, Paper) unless we make them reachable, volume-only denial of service, scanner output without a demonstrated impact, and social engineering or physical attacks.

## Safe harbour

We won't take legal action over good-faith research that follows this policy, only tests systems you own or may test, and avoids privacy violations, data loss and harm to other people's servers and players.
