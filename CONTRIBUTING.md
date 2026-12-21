# Contributing

Thanks for helping. These are the defaults for every Xena Studios repository; a
repository's own CONTRIBUTING.md (as in [Raptr](https://github.com/xena-studios/raptr/blob/main/CONTRIBUTING.md))
comes first, with its setup and checks.

## How changes go in

A branch per change and a pull request into `main`, squash-merged once its checks pass, so
the pull request's title becomes the commit. Write it as a
[Conventional Commit](https://www.conventionalcommits.org): a type (`feat`, `fix`, `perf`,
`refactor`, `docs`, `test`, `build`, `ci`, `chore`), an optional scope, and what changed:

```
fix(app): keep the console scrolled to the end
docs: say where the data folder lives on Linux
```

A breaking change gets a `!` (`feat(protocol)!: …`) and a `BREAKING CHANGE:` line in the
body. Add a line to the repository's CHANGELOG.md for anything a user would notice.

## Developer Certificate of Origin (DCO)

We use the [Developer Certificate of Origin 1.1](https://developercertificate.org/) instead
of a CLA: you keep the copyright to your contributions, and they're licensed under the
repository's licence. Every commit must be signed off:

```sh
git commit -s -m "fix(app): keep the console scrolled to the end"
```

The name and email must match the commit author, and CI checks it on pull requests.
Forgot? `git commit --amend -s`, or `git rebase --signoff main` for a branch.

## Dependencies

A new dependency only when it's truly needed, pinned to an exact version published at least
14 days ago. Renovate proposes updates with the same rule; a security fix that can't wait
gets the `security-fix` label.

## Conduct

Everyone follows the [code of conduct](CODE_OF_CONDUCT.md).
