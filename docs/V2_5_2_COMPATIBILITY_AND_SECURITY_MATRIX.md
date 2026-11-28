# PodMesh `v2.5.2` Compatibility & End-to-End Security Matrix

This document specifies the **PodMesh `v2.5.2`** end-to-end architectural and security contracts across the core runtime (`podmesh`), distributed CAS storage (`podmesh-meshfs`), S3-compatible gateway (`podmesh-meshfs-s3`), backup server (`podmesh-pmbs`), Proxmox VE storage plugin (`podmesh-pve-plugin`), bare-metal installer (`podmesh-installer`), administration console (`podmesh-cockpit`), and desktop client (`podmesh-desktop`).

In accordance with **Kerckhoffs's principle**, all protocol structures, cryptographic verification algorithms, and defense-in-depth state machines are publicly documented; security relies exclusively on cryptographic key material and site-specific secrets.

---

## 1. End-to-End Component Compatibility Matrix (`v2.5.2`)

| Component | Version | Primary Contract in `v2.5.2` | Transport / IPC Boundary |
| :--- | :--- | :--- | :--- |
| **`podmesh` (`membrane-init`)** | `2.5.2` | `#![forbid(unsafe_code)]` Declarative Socket-Bus & Trampoline Plan (`--stage pid1` / `--stage organelle`) + Live Linux `/proc/<pid>` Kernel State Inspector (`inspect_linux_proc_attestation`, `--stage attest`) | Kernel `procfs` (`/proc/<pid>`) / `AF_UNIX` (`0660`) |
| **`podmesh-meshfs`** | `2.5.2` | `PrincipalContext` attribution, Sentinel CoW Quarantine (`<volume>__quarantine`), WORM snapshots (`snap_worm_pre_alert_*`), server-side `block-image` volume class binding | Local FUSE / Authenticated HTTP & `AF_UNIX` |
| **`podmesh-meshfs-s3`** | `2.5.2` | SigV4 / Session Principal Extraction (`X-MeshFS-Principal-*`), HTTP `507 Insufficient Storage` (`QuotaExceeded`) mapping, Quarantine Bucket Isolation | S3 REST API -> MeshFS IPC |
| **`podmesh-pmbs`** | `2.5.2` | `ManifestClass::{Canonical, Forensic}`, automatic exclusion of `__quarantine` and Law 28 Tier 2 derived caches (`nosav/cache/`, `@space_*_ged_qdrant`) from canonical schedules, `--allow-forensic-restore` guard, immutable CAS `gc_root: true` | HTTPS / Loopback HTTP (`8007`) & `AF_UNIX` (`0600`) |
| **`podmesh-pve-plugin`** | `2.5.2` | Server-side `meshfs-volume-class => 'block-image'` provisioning in `alloc_image`, **fail-closed (`die`)** WORM Merkle snapshots in `volume_snapshot` / `volume_snapshot_delete`, non-blocking `pvestatd` probe (`--connect-timeout 2 --max-time 5`) | PVE Storage Plugin Perl API |
| **`podmesh-installer`** | `2.5.2` | Hardened `/run/podmesh/installer.sock` (`0700` dir, `0600` socket), **Kernel `SO_PEERCRED` (`uid == 0`) caller verification on every connection**, and Two-Step `plan -> apply(plan_hash)` destructive disk guard | `AF_UNIX` JSON IPC (`SO_PEERCRED`) |
| **`podmesh-cockpit`** | `2.5.2` | `COCKPIT_READ_ONLY_DEFAULT = true`, zero socket edge to the vault organelle (Law 27), **Constant-time (`crypto.timingSafeEqual`) Dual-Authorization RBAC** (`X-PodMesh-Operator-Token` + `X-PodMesh-Second-Approver-Token` + `plan_hash`) | HTTPS / SSE & REST |
| **`podmesh-desktop`** | `2.5.2` | Native macOS Keychain (`security`) & Linux Secret Service (`secret-tool`) token storage (`0600` fallback), FUSE-T mount integration (`-o volname=...`), interactive Quarantine Banner | Local Desktop IPC / WireGuard Tunnel |

---

## 2. `membrane-init` (`v2.5.2`): Declarative Plan Generation vs Live `/proc/<pid>` Kernel Inspection

`crates/membrane-init` (`#![forbid(unsafe_code)]`) strictly separates declarative compilation from live kernel state inspection:

1. **Declarative Plan & Two-Stage Re-Exec Trampoline Specification (`execution_mode: "declarative_plan_generation"`)**:
   - `podmesh-membrane-init validate <manifest.json>` and `podmesh-membrane-init plan <manifest.json>` validate Laws 26, 27, and 28 and compute the deterministic `MembraneActivationPlan` (`contract_sha256`, `LISTEN_FDS` table, `ScopedSocketMountView`, and `NetworkIsolationPolicy`).
   - `podmesh-membrane-init --stage pid1 --manifest <manifest.json>` and `--stage organelle --unit <name> --plan-hash <hash> --manifest <manifest.json>` emit the deterministic Stage 1 / Stage 2 trampoline invocation plans and verify the compiled `contract_sha256` without `unsafe` `pre_exec` hooks.
2. **Live Linux `/proc/<pid>` Kernel State Attestation (`execution_mode: "linux_procfs_kernel_inspection"`)**:
   - `inspect_linux_proc_attestation(pid, plan_hash)` (exposed via `podmesh-membrane-init --stage attest --pid <pid> --plan-hash <hash> --manifest <manifest.json>`) reads live Linux kernel procfs/cgroup state using 100% safe `std::fs`:
     - `/proc/<pid>/status` (`Name:`, `Seccomp:`, `NoNewPrivs:`)
     - `/proc/<pid>/environ` (`SHAPER_ORGANELLE_UNIT`, `SHAPER_PLAN_HASH`, `SHAPER_EXPECTED_MEMORY_MAX_BYTES`)
     - `/proc/<pid>/mountinfo` (and `/proc/<pid>/root/run/shaper` if accessible) to enumerate mounted `/run/shaper/*.sock` endpoints
     - `/proc/<pid>/fd` to verify only descriptors `0..=3` (`SD_LISTEN_FDS_START`) are open at the attestation barrier
     - `/proc/<pid>/cgroup` and `/sys/fs/cgroup/.../memory.max` to verify active memory limits
   - `verify_post_exec_attestation(&plan, &attestation)` fails closed immediately if any mounted socket, open FD, seccomp state, or cgroup ceiling diverges from the compiled `MembraneActivationPlan`.

---

## 3. `podmesh-installer` (`v2.5.2`): Kernel `SO_PEERCRED` (`uid == 0`) & Two-Step `plan -> apply(plan_hash)`

1. **Socket Placement & Permissions**:
   - Binds exclusively under `/run/podmesh/installer.sock` inside a `0700` directory with socket mode `0600`, rejecting `/tmp` and `/var/tmp` paths.
2. **Kernel `SO_PEERCRED` (`uid == 0`) Enforcement**:
   - Every accepted `AF_UNIX` connection is inspected via `getsockopt(SOL_SOCKET, SO_PEERCRED)` in both `backend/src/lib.rs` (`verify_peer_uid`) and `backend/podmesh_installerd.py` (`verify_peer_credentials`). Connections from `uid != 0` are rejected with `PermissionDenied` before any command is parsed.
3. **Two-Step Destructive Guard**:
   - Destructive operations (`install`, `format`, `START_INSTALL`, `FORMAT_DISKS`) require the exact `plan_hash` returned by a prior `PLAN` call matching the target disk list and RAID profile.

---

## 4. `podmesh-pve-plugin` (`v2.5.2`): Server-Side `block-image` Binding & Fail-Closed WORM Snapshots

1. **Server-Side Volume Class Binding (No Unauthenticated Request Header Bypass)**:
   - Volume class (`block-image` vs `file-share`) is bound server-side during authenticated volume provisioning (`alloc_image` -> `POST /api/v1/meshfs/volumes` and `meshfs-mount --volume-class=...`), never toggled via unauthenticated HTTP probe headers.
2. **Fail-Closed (`die`) WORM Merkle Snapshots**:
   - In `PVE/Storage/Custom/MeshFSPlugin.pm`, `alloc_image`, `volume_snapshot`, and `volume_snapshot_delete` call `die` (never `warn`) if the MeshFS WORM Merkle snapshot API call fails, aborting the Proxmox storage operation fail-closed.
3. **Non-Blocking `pvestatd` Probes**:
   - Health and listing probes enforce `--connect-timeout 2 --max-time 5` so `pvestatd` workers never stall.

---

## 5. `podmesh-cockpit` (`v2.5.2`): Law 27 Vault Isolation & Constant-Time Dual-RBAC

1. **Read-Only Default & Law 27 Vault Isolation**:
   - `COCKPIT_READ_ONLY_DEFAULT = true` and `assertNoVaultSocketEdge` prevent any socket connection to the vault organelle.
2. **Constant-Time Dual-Authorization RBAC**:
   - `/api/quarantine/merge` and `/api/quarantine/discard` verify `X-PodMesh-Operator-Token` and `X-PodMesh-Second-Approver-Token` using `crypto.timingSafeEqual` over SHA-256 digests (`constantTimeTokenEquals`) against configured operator and second-approver credentials while enforcing principal distinctness (`403` on missing, short, identical, or forged tokens) and deterministic `plan_hash` matching (`428`/`409`).
