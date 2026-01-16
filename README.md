# Currency Converter (Tauri + React + TypeScript)

Compact Tauri desktop/web app with React, Vite, Tailwind.

## Prerequisites
- Node 18+ and a package manager (Yarn/NPM).
- Rust toolchain: [rustup](https://rustup.rs/).
- Tauri deps (Linux): see [Tauri v2 prerequisites](https://tauri.app/v2/guides/getting-started/prerequisites/). Example (Debian/Ubuntu):  
  `sudo apt install libwebkit2gtk-4.1-dev libgtk-3-dev libayatana-appindicator3-dev patchelf`
- Tauri CLI (already a dev dependency): `yarn add -D @tauri-apps/cli`

## Install & Run (dev)
```bash
yarn install
yarn tauri dev
```

## Build (prod)
```bash
yarn tauri build
# binaries in src-tauri/target/release
```

## Tech overview
- UI: React 19 + Vite + Tailwind (utility-first styling).
- State/query: React Query para requests e cache.
- Routing: React Router.
- Desktop: Tauri v2 (Rust backend).
- External API: request HTTP in Rust (`reqwest`) to https://api.frankfurter.dev (currency converter).

## Updater / Signature key
- Public key is currently inline in `src-tauri/tauri.conf.json` at `plugins.updater.pubkey`.
- Recommended: move it to `src-tauri/pubkey.pem` (copy the block `-----BEGIN ... END PGP PUBLIC KEY BLOCK-----`) and set in config: `"pubkey": "file:./pubkey.pem"`.
- Signing (Tauri v2):
  ```bash
  export TAURI_PRIVATE_KEY="...your private key..."
  export TAURI_KEY_PASSWORD="...password..."
  yarn tauri build
  ```
  The updater will verify with the public key. More: https://tauri.app/v2/guides/distribution/updater/#signing