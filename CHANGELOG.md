# Changelog

All notable changes are listed here, newest first, following
[Conventional Commits](https://www.conventionalcommits.org).

## [Unreleased]

### Removed

- **EffectDupe** is off the profile: it's no longer in development.

### Fixed

- **The sign-off check** fails when it can't read the pull request's commits; it used to pass.

### Changed

- **InfusionMC**, the studio's Minecraft survival server, is on the profile under "In the works", and
  every product links its website: Raptr's download page and Raptr Cloud, and Swoop's site and
  docs, are new. InfusionMC's site isn't up yet, so the link check lists it as such instead of
  failing. Support and security say where to write about InfusionMC.
- **Swoop**, the studio's Minecraft client, is on the profile with its logo and source, still
  under "In the works" as it isn't released yet. Support and security name it too.
- **The profile** lists what's in the works (the Minecraft client and EffectDupe), as
  xenastudios.co does, and the images' alt text says what they say.
- **The profile's first line** follows the studio's tagline: "Xena Studios makes tools for
  hosting and playing games."

### Added

- **The studio's Renovate settings** (`renovate-config.json`), as Raptr set them: the
  two-week rule, security fixes at once, Monday updates, Actions monthly and pinned. Every
  repository extends them (`local>xena-studios/.github:renovate-config`); EffectDupe
  already did, and was left without them after the 2026-12-12 reset.
- **The organisation profile**, after the 2026-12-12 reset: the studio and Raptr, with the
  header from the brand repository and Raptr's logo from its press kit.
- **Default community files** for repositories without their own: contributing (Conventional
  Commits, DCO, the two-week rule), security, support, the code of conduct, and issue and
  pull request templates.
