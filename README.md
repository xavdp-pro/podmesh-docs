# PodMesh Documentation & Interactive 2D/3D Fractal Cathedral Showcase (`podmesh-docs` v2.5.6)

**Official Public Documentation Portal & Didactic Simulator (`https://podmesh.xavdp.pro`)**

`podmesh-docs` is the public documentation and interactive architectural showcase for **PodMesh** (the sovereign distributed container, Btrfs `@spaces`, and MeshFS orchestration engine). Transitioning from the experimental v2.5.3 demonstrator, **v2.5.6** showcases the universal multi-platform architecture (Proxmox VE + TrueNAS + Synology + Windows + Podman), FastCDC / BLAKE3 atomic chunk ingestion, and WireGuard Dual-Hub resilience without SPOF.

---

## Highlights

1. **Technical Architecture Showcase (`/` — `TechnicalShowcasePage`)**:
   - Comprehensive visual and technical documentation of the PodMesh architecture: OpenRaft 3/4 consensus, Btrfs `@spaces` subvolume isolation, ZSTD 1-click space teleportation (< 1.60 s), MeshFS Content-Addressable Storage (FastCDC 4 MiB chunks), and PMBS Merkle-tree backups.
   - Interactive SVG architecture diagrams and Human–AI Tandem operational contracts aligned with **SHAPER OS v1.15** and **SHAPER Three Layers**.

2. **Interactive 2D/3D Fractal Cathedral Didactic Simulator (`/cathedrale` — `FractalsPage`)**:
   - **3D Spherical Orbital Engine (60 FPS)**: Explore 1,000+ simulated client spaces orbiting domain SaaS clusters with real-time energy beams linking the Master Ledger to autonomous Pull Makers.
   - **Unfolded 2D Hierarchy**: Inspect every fractal stratum from **Stage 0** (Sovereign Root & OpenRaft Quorum) and **Stage 1** (Master Governor & Private Unix Socket Ledger) through **Stage 1.5** (Makers), **Stage 2** (SaaS Governors), **Stage 3** (Client Spaces), and **Stage 4** (Application Stem Cells: Web, API, Private MariaDB UDS, MeshFS CAS).
   - **Didactic Resource & Chaos Sandbox**: Test dynamic cgroups v2 quota sliders, Raft replication policies ($1\times$, $2\times$, $3\times$), and Dual-Hub WireGuard anti-SPOF failover (Fiber + Starlink LEO satellite switchover in 780 ms) in a 100% safe, read-only browser sandbox.

3. **SLA & Qualification Evidence (`/validation` — `ValidationPage`)**:
   - Clear presentation of the PodMesh Ladder of Truth, certification gates, and operational boundaries.

---

## Quick Start

### Prerequisites
- **Node.js**: `>= 22.0.0`

### Run Locally

```bash
# Install dependencies
npm install

# Start Vite development server with hot reload
npm run dev:vite

# Build static production bundle into dist/
npm run build

# Serve production build
npm start
```

---

## Governance & Companion Repositories

- **[xavdp-pro/podmesh](https://github.com/xavdp-pro/podmesh)** — The core Rust bare-metal daemon and CLI (`podmesh-daemon`).
- **[xavdp-pro/podmesh-meshsql](https://github.com/xavdp-pro/podmesh-meshsql)** — Safe-Rust 1-to-N P2P Distributed SQL Engine (`v2.6.0`, OpenRaft + SQLite WAL + `MSF1` binary wire + 64 KiB BLAKE3 CAS snapshots).
- **[xavdp-pro/podmesh-meshsql-node](https://github.com/xavdp-pro/podmesh-meshsql-node)** — Official zero-dependency Node.js ESM SDK (`@podmesh/meshsql` `v2.6.0`).
- **[INTENT.md](INTENT.md)** — Purpose and public sandbox separation rationale.
- **[LAW.md](LAW.md)** — Read-only sandbox, RFC 5737 hygiene, and Rule 38/0G simulation honesty invariants.
- **[LINEAGE.md](LINEAGE.md)** — Evolution and v2.5.3 SHAPER PHOENIX separation record.
- **[AGENTS.md](AGENTS.md)** — Collaboration rules for AI agents.
- **[DEDICATION.md](DEDICATION.md)** — Dedication by Xavier de Poorter.
- **[LICENSE](LICENSE)** — GNU Affero General Public License v3.0 or later (`AGPL-3.0-or-later`).

## Work with Xavier de Poorter

I design and build infrastructure, custom applications and SaaS products. If you’re starting a project or need help with an existing system, email me directly at [xavier@xavdp.pro](mailto:xavier@xavdp.pro). A few lines about what you want to build or improve are enough. [Explore my work](https://xavdp.pro/).

---

## Support

If you find this project useful and would like to support its development, you can buy me a coffee:

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/xavdp)
