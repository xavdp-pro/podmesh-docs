# PodMesh `v2.5.1` / `v2.5.2` Compatibility & End-to-End Security Matrix

> **Note (`v2.5.2` Surgical Closure)**: See [`V2_5_2_COMPATIBILITY_AND_SECURITY_MATRIX.md`](./V2_5_2_COMPATIBILITY_AND_SECURITY_MATRIX.md) for the canonical `v2.5.2` specification, including:
> - `membrane-init` (`v2.5.2`): explicit separation between `#![forbid(unsafe_code)]` declarative plan generation (`plan`, `--stage pid1`, `--stage organelle`) and live Linux `/proc/<pid>` kernel state inspection (`inspect_linux_proc_attestation`, `--stage attest`).
> - `podmesh-installer` (`v2.5.2`): kernel `SO_PEERCRED` (`uid == 0`) verification on every `/run/podmesh/installer.sock` connection plus two-step `plan -> apply(plan_hash)` destructive guard.
> - `podmesh-pve-plugin` (`v2.5.2`): fail-closed (`die`) WORM Merkle snapshots on `block-image` volumes and server-side volume class binding (no unauthenticated HTTP header bypass).
> - `podmesh-cockpit` (`v2.5.2`): constant-time (`crypto.timingSafeEqual`) dual-authorization RBAC verification and negative RBAC test suite.
