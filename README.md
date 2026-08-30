# Aequora Sync — Official Web Platform

The official technical portal, architecture documentation, API reference, and interactive protocol simulator for **Aequora Sync**.

## Highlights & Features

- **36 System Architecture Specifications**: Full specs across 8 architectural tiers (Parts 01–36) with markdown rendering, diagrams, and invariant tags.
- **66 Workspace Crates API Matrix**: Full public API catalog across all 66 modular crates with trait signatures, public structs, enums, and dependencies.
- **Interactive Protocol Simulator**: 4-phase transaction cycle simulator (Local ACID write, AEQ1 Postcard framing, Authoritative commit, and Client reconciliation) with offline testing, packet drop simulation, and Merkle anti-entropy repair.
- **238 Formal Correctness Invariants**: Searchable registry (`AEQ-INV-001` through `AEQ-INV-238`).
- **Full Guides & Tutorials**: Step-by-step School ERP tutorial, custom database storage adapter guide, ACID crash recovery playbook, and chaos testing insights.
- **Ultra-Fast Fuzzy Search**: Instant modal search with `Cmd+K` / `Ctrl+K`.
- **Sleek Dual Theme**: Glassmorphic dark and light theme options.

## Quick Start / Local Preview

To preview locally using Python:

```bash
python3 -m http.server 3000 --directory /home/irshad/Projects/aequora-site
```

Open [http://localhost:3000](http://localhost:3000) in your web browser.
