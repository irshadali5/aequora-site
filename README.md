# Aequora Sync — Official Web Platform (Axum + Askama + HTMX)

The official technical portal, architecture documentation, public API reference, integrated wiki, and interactive protocol simulator for **Aequora Sync** — built in Rust with **Axum**, **Askama**, and **HTMX**, and configured for **Cloudflare Workers (Free Tier)**.

---

## Architecture & Stack

- **Web Framework**: [Axum 0.8](https://github.com/tokio-rs/axum) (shared router for both native local server and Cloudflare Workers `wasm32`)
- **Templating**: [Askama 0.13](https://github.com/djc/askama) (compile-time type-safe HTML templates)
- **Interactivity**: [HTMX 2.0](https://htmx.org/) (server-driven search, layer/category filtering, crate & invariant modals, and stateless 4-phase protocol simulator)
- **Markdown**: `pulldown-cmark` with automatic Table of Contents extraction and inline `AEQ-INV-*` badge linking
- **Edge Deployment**: Cloudflare Workers (`worker` crate + `wrangler.toml` with Workers Static Assets `[assets]` for `public/`)

---

## Local Development & Testing

Run the Rust unit and route integration tests:

```bash
cargo test
```

Run the native Axum development server:

```bash
cargo run
```

Open [http://localhost:8088](http://localhost:8088) in your browser.

---

## Deploying to Cloudflare Workers (Free Tier)

1. Install `worker-build` and `wrangler`:
   ```bash
   cargo install worker-build
   npm install -g wrangler
   ```
2. Authenticate and deploy:
   ```bash
   wrangler login
   wrangler deploy
   ```
3. Or push to `main` with `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` configured in GitHub Actions secrets (`.github/workflows/deploy.yml`).
