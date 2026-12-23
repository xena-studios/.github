<img src="https://raw.githubusercontent.com/xena-studios/brand/main/github/dotgithub-banner.png" alt="XENA STUDIOS // GITHUB: Xena Studios. Tools for hosting and playing games.">

# Xena Studios on GitHub

This repository holds the [Xena Studios](https://xenastudios.co) organisation's profile,
shown at [github.com/xena-studios](https://github.com/xena-studios), and the community files
every repository without its own uses.

| What | Where |
|---|---|
| The profile page | [profile/README.md](profile/README.md) |
| Default community files | [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), [SUPPORT.md](SUPPORT.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) |
| Default issue and pull request templates | [.github/ISSUE_TEMPLATE/](.github/ISSUE_TEMPLATE/), [.github/PULL_REQUEST_TEMPLATE.md](.github/PULL_REQUEST_TEMPLATE.md) |
| The studio's Renovate settings, which every repository extends | [renovate-config.json](renovate-config.json) |

The images aren't copied here: the profile links the
[brand repository](https://github.com/xena-studios/brand) and each product's own press
kit, so they follow any change there. A product gets its own section once it's out; until
then it's listed under "In the works".

## Changes

`main` takes changes only through pull requests, squash-merged once the checks pass, as in
the other repositories: [CONTRIBUTING.md](CONTRIBUTING.md) has the commit style and the
sign-off. A change here reaches every repository without its own files, so keep the
defaults general. A mistake in `renovate-config.json` stops Renovate in every repository, so
CI parses it on every pull request.

```sh
node scripts/check.mjs            # every local link and file is there
node scripts/check.mjs --online   # and every image and page linked from outside answers
```

A site we link before it's up goes in `notUpYet` in [scripts/check.mjs](scripts/check.mjs), so
it doesn't fail the check; take it out once the site answers.

## Licence

The profile and this README are © Xena Studios, all rights reserved ([LICENSE](LICENSE)).
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) is the [Contributor Covenant](https://www.contributor-covenant.org)
2.1, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
