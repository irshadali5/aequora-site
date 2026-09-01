# Aequora Sync — Official Web Platform

The official technical portal, architecture documentation, API reference, and interactive protocol simulator for **Aequora Sync**.

## Highlights & Features

- **50 System Architecture Specifications**: Full specifications across 12 architectural tiers (Parts 01–50) with markdown rendering, diagrams, and invariant tags.
- **90 Workspace Crates API Matrix**: Full public API catalog across all 90 modular crates with trait signatures, public structs, enums, and dependencies.
- **346 Normative Invariants**: Formal correctness invariant registry (`AEQ-INV-001` through `AEQ-INV-346`) with model assertions, property tests, and diagnostic counter mappings.
- **8 Comprehensive Guides & Tutorials**: Multi-tenant School ERP offline sync, ACID crash recovery, custom database storage adapters, 100k-node chaos simulation insights, and public Rust SDK stability contracts.
- **Interactive Protocol Simulator**: 4-phase transaction cycle simulator (Local ACID write, Framed Postcard wire codec, Authoritative commit, and Client reconciliation) with offline queuing, packet drop simulation, and Merkle anti-entropy self-repair.
- **Ultra-Fast Fuzzy Search**: Instant modal search with `Cmd+K` / `Ctrl+K`.
- **Mobile-First & Desktop UI**: Smooth off-canvas drawer, responsive fluid typography, floating TOC sheet, and dual dark/light themes.

## Tooling & Runtime

This project uses **[Bun](https://bun.sh)** strictly for all development, serving, and testing.

### Local Development Server

Run the Bun static server:

```bash
bun run dev
```

Open [http://localhost:8088](http://localhost:8088) in your browser.

### Run Integrity Tests

```bash
bun test
```

### Syntax & Lint Checks

```bash
bun run check
```
