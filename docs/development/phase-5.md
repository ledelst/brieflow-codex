# Phase 5E · Amarel compatibility report

**Decision on December 24, 2026** — Proceed to Phase 6 permission and reporting work with synthetic examples. Keep production analysis, automated recovery and transfers unqualified. No individual screen was assessed.

This report consolidates [observations from December 23–24](progress.md) against project commit `0b50bf71fafe3c10304a2227a26e6e3ad0d94d44` and plugin 0.1.1. It supersedes the initial environment count and the assumption that a dedicated Amarel project fileset is needed. It does not grant permission to use computing resources.

## What the evidence supports

| Area | Evidence | Limit of the finding |
|---|---|---|
| Codex | The installed plugin answered one independent documentation test correctly after revision. | The [Phase 4 audit](phase-4.md) found no bundled enforcement or analysis tools. The installed skill does not carry lab rules into a new folder. |
| 5A · Login and CPU | The login shell and one interactive CPU session reported Python 3.12.4, Conda 24.5.0, Lmod 9.4 and Apptainer 1.6.0. The CPU job matched its Slurm control groups. | The interactive environment may inherit login settings. Batch startup, filesystem visibility and resource enforcement were not tested. Git was absent from the CPU shell despite a module listing. |
| 5B · Software | The latest inventory retained editable Brieflow 1.5.0 and 1.5.1 installations. Their recorded Slurm executor, NumPy and pandas versions differ from the [reviewed baseline](baseline.md). | No qualified 1.5.2 environment was demonstrated. Editable package labels cannot identify the actual source revision. Leave prior installations intact. |
| 5C · Scheduling | The account matched access filters for main, nonpre, mem and gpu. All four showed a two-minute default and a 72-hour maximum. | Access filters do not guarantee allocation. The profile's effective runtime can override the default. Shared service limits do not set a safe number of simultaneous jobs. |
| 5C.2 · GPU | Slurm accounting confirmed completion of one device query. The assigned L40S reported 46,068 MiB and driver 580.126.09. | No framework, container or model ran. A successful device query cannot establish software compatibility or guarantee the next device type. |
| 5D · Storage | Home and scratch usage was below soft quotas at reassessment. The lab confirmed shared Rutgers Research Data Storage (RDS) for retained copies. | Available RDS capacity, restore arrangements and screen-specific peak demand remain unknown. Quota counters and access flags alone cannot establish sufficient capacity. |

## Site decisions still needed

| Decision owner | Question to resolve | Until resolved |
|---|---|---|
| Rutgers OARC | Where may a persistent lightweight Snakemake controller run, and what monitoring frequency is appropriate for the native scheduler integration? | No assumed login-node exception. Preserve the native controller. Avoid duplicate monitoring. |
| Rutgers OARC and lab software owner | Which location and dependency sources are approved for installation? Are Git and required package sources accessible there? | No provisioning. Do not modify base or migrate the software stack. |
| Lab data steward and Rutgers IT | Which information can enter the selected AI service, logs and backups? What recovery protection applies to the RDS share? | Use only public or artificial examples for development. Keep private records outside Git. |

The [job guide](https://user-guide-f4258a.gitlab.io/jobs/) and [monitoring rules](https://user-guide-f4258a.gitlab.io/jobs/monitoring/) govern site use. Do not turn the supervised watch exception into unattended polling. The [partition guide](https://user-guide-f4258a.gitlab.io/jobs/partitions/) lists one GPU in use per user for the general GPU service. A blank scheduler field does not remove that restriction. Recheck applicable limits before use.

## Evidence required for each screen

1. **Identity.** Follow the [screen-specific installation guidance](https://brieflow.readthedocs.io/en/latest/2.installation_analysis_setup.html). Record the template origin, actual screen and engine commits, local modifications, dedicated environment and editable source location. An environment pointing at another screen is a mismatch even if both versions agree.
2. **Software.** Retain the reviewed dependency record and evidence of a separately approved installation check. Verify relevant software in the intended compute context. An optional external service requires its own review. Technical success does not establish scientific acceptance.
3. **Permission.** Confirm applicable lab and checkout rules, scope, data access, costs, stop conditions and approved resources. Treat launcher previews as potentially state-changing because of logging and lock handling. Do not assume that a prior authorization covers recovery.
4. **Storage.** Record private estimates for persistent software and caches, peak simultaneous scratch use, file counts and new retained data. Compare each separately against current headroom after other commitments and a reserve. The shared allocation total cannot substitute for free space. No fixed reserve was established as site policy.
5. **Retention.** Keep working copies on scratch and retained copies on RDS. The supplied connection guide rules out direct job I/O on RDS. Require independent transfer evidence and preserve the source if verification is incomplete. No automatic cleanup. Review [scratch retention](https://user-guide-f4258a.gitlab.io/filesystems/utilization/), [snapshot limits](https://user-guide-f4258a.gitlab.io/filesystems/snapshots/) and [RDS suitability](https://it.rutgers.edu/research-computing/research-computing-faqs/).

## Phase 6 handoff

Start with documentation-only behavior when context is missing. Test synthetic records covering missing lab rules, identical version labels with different source locations, an active lock, stale quota data and a completed job with an unverified transfer. Each case should identify the specific unknown or conflict without changing state. Report scheduler outcome, technical validation, quality evidence, researcher acceptance and preservation separately. Reassess when software, project identity, site policy or allocation changes.
