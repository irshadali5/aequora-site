# Aequora Sync — Official Web Platform

The official technical portal, architecture documentation, public API reference, integrated wiki, and interactive protocol simulator for **Aequora Sync** in Rust.

---

## 🌟 Highlights & Features

- **🏛️ 50 System Architecture Specifications**: Full authoritative specifications across 12 architectural tiers (Parts 01–50) with rich markdown rendering, flowcharts, protocol timing diagrams, and normative invariant tags (`sys-arch/` and live viewer).
- **📦 94 Workspace Crates & Comprehensive Public API Catalog**: Complete public API explorer across all 94 modular crates and 9 formal architecture layers. Features trait method signatures, struct fields and constructors, enum variants, public functions, module docs, dependency graphs, and ready-to-copy `Cargo.toml` snippets.
- **📖 Integrated Official Architecture Wiki**: Seamless access to the official Aequora Wiki (`wiki/`), including the architecture home portal, navigation sidebar tree, tier index, and cross-linked specification mirrors with WikiLinks resolution.
- **🛡️ 346 Normative Invariants**: Formal correctness invariant registry (`AEQ-INV-001` through `AEQ-INV-346`) with executable model assertions, quickcheck property tests, adapter verification suites, and diagnostic counter mappings.
- **📚 8 In-Depth Guides & Tutorials**: Multi-tenant School ERP offline sync, ACID crash recovery, custom database storage adapters, 100k-node chaos simulation insights, public Rust SDK stability contracts, high-assurance memory budgets, and enterprise deployment blueprints.
- **⚡ Interactive 4-Phase Protocol Simulator**: Real-time transaction engine simulating local ACID writes, framed Postcard wire serialization, authoritative server commits, client reconciliation, offline queues, network packet loss, and Merkle anti-entropy self-repair.
- **🔍 Deep Symbol Fuzzy Search (`Cmd+K` / `Ctrl+K`)**: Instant modal search indexing all 50 specs, 94 crates, individual trait/struct/enum API symbols, wiki articles, and formal invariants.
- **📱 Responsive Mobile & Desktop Experience**: Fluid off-canvas drawer navigation, floating table of contents sheet, responsive typography, and dual dark/light themes.

---

## 🏗️ Workspace Crate Architecture Layers

The 94 production crates strictly enforce one-way dependency boundaries verified by 22 Guppy boundary rules:

| Layer | Architecture Layer | Crates Count | Key Capabilities & Facades |
|:---:|---|:---:|---|
| **0** | **Foundation** | 15 | Primitives, normative invariants, clocks, capability tokens, storage core |
| **1** | **Protocol Contracts** | 25 | Wire DTOs, Postcard codecs, streaming frames, admin models, audit records |
| **2** | **Domain Execution** | 17 | Domain handlers, journals, conflict policies, background jobs, migrations |
| **3** | **Storage Contracts** | 4 | Neutral storage adapter SDK, outbox contracts, capability manifests |
| **4** | **Sync Engines** | 6 | One-shot reconciliation, authoritative server orchestration, live presence |
| **5** | **Physical Adapters** | 3 | PostgreSQL authoritative, Stoolap local, and SQLite local adapters |
| **6** | **Integration & Platform** | 14 | Desktop/mobile runtime hosts, Axum server, Dioxus reactive client, QUIC |
| **7** | **Applications & SDK** | 7 | Public SDK facade (`aequora`), CLI toolchain, schema registry codegen |
| **8** | **Tooling & Verification** | 3 | Architecture verification (`aequora-dev`), invariant models, chaos testkit |

---

## 🛠️ Tooling & Runtime

This project uses **[Bun](https://bun.sh)** strictly for all development, local serving, and test automation.

### Local Development Server

Start the Bun static server:

```bash
bun run dev
```

Navigate to [http://localhost:8088](http://localhost:8088) in your browser.

### Run Integrity Tests

Run the full Bun test suite:

```bash
bun test
```

### Run Syntax & Lint Checks

Verify syntax across all data modules and application scripts:

```bash
bun run check
```

---

## 📁 Repository Directory Structure

```
aequora-site/
├── sys-arch/           # Authoritative 50 system architecture specifications (Parts 01–50)
├── wiki/               # Official Aequora Wiki documentation, Home, Sidebar, and spec mirrors
├── data_specs.js       # Spec dataset with full markdown, metadata, and invariant links
├── data_crates.js      # 94 Workspace crates with public trait, struct, enum, and method APIs
├── data_wiki.js        # Bundled official wiki dataset for instant offline browsing
├── data_invariants.js  # 346 Normative correctness invariants registry
├── data_guides.js      # 8 Comprehensive engineering guides & tutorials
├── app.js              # SPA router, markdown engine, modal drawers, and search controller
├── simulator.js        # Interactive 4-phase distributed sync transaction engine
├── server.js           # Lightweight Bun static server
├── site.test.js        # Automated integrity test suite (Bun test)
├── lint.js             # Fast JS syntax validator
├── index.html          # Semantic HTML5 entrypoint with dual-theme styling
├── styles.css          # Modern dark/light design system with fluid typography
└── package.json        # Bun package manifest
```
