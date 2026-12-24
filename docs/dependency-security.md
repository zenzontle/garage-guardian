# Dependency security

Use Node.js 22 and pnpm 12.29.0, pinned in `package.json`. CI reads the same pnpm pin.

## Install policy

`pnpm-workspace.yaml` applies the [pnpm supply-chain mitigations](https://pnpm.io/supply-chain-security) to local and CI installs. Releases must be at least one week old; missing publication dates or a range with no eligible release fail installation. Transitive Git/tarball dependencies are blocked, and `trustPolicy: no-downgrade` rejects a release whose publishing trust is lower than an earlier release. Frozen installs keep these checks enabled. Two existing releases without provenance, `eslint-import-resolver-typescript@3.10.1` and `undici-types@6.21.0`, have exact-version trust exceptions recorded in the configuration; their registry integrity hashes match the committed lockfile. Review these exceptions when updating the affected dependencies.

## Install scripts

No dependency install script is approved to run. `allowBuilds` in `pnpm-workspace.yaml` denies the `@parcel/watcher` and `@swc/core` scripts, which were reviewed and are not needed. An unreviewed script fails an ordinary local install. All CI jobs that install dependencies use `--ignore-scripts` to skip all install scripts; CI does not enforce the unreviewed-script failure check.

Before approving a script in `allowBuilds`, inspect it and any helpers it invokes, and approve only the exact version reviewed. Repeat the review when updating an approved package. Keep optional dependencies enabled so the tooling can use the native binaries recorded in the lockfile.

## Changing dependencies

Commit `pnpm-lock.yaml` with dependency changes and review its integrity and source changes alongside `package.json` and the build policy. Use `pnpm install --frozen-lockfile` for ordinary installs; use `pnpm add` or `pnpm update` for intentional dependency changes. If a security update is blocked, review the upstream release and use a narrowly scoped, version-specific exception only when needed, documenting the reason in the configuration.

## Audits

Run `pnpm audit` before releases; these policies complement known-vulnerability checks.

pnpm 12 records its own dependencies in the first document of a two-document lockfile. Any vulnerability scanner or SBOM tool must read both documents to include application dependencies.
