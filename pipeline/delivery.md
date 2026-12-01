# Delivery of orla-il-banks (counted 2026-12-01 06:00 from Task Floor's run logs and linked pull requests; counts only)

KPI 1: pull request wait to merge (open → merge). KPI 2: conversion to merge = merged / (merged + closed unmerged + reverted). Goal for nudges: zero (answers, permissions, «go on», status checks, restarts, stops for the owner). Outcomes: change failure = (reverted + hotfixes) / (merged + reverted); rework = finished work the owner sent back to verify or restart, or another task continued; time to restore = a reverted change's merge to its revert's.

## Last 24 hours

| Agent | Tasks | Output tokens | PRs opened | Merged | Wait median h | Wait mean h | Conversion | Closed / reverted / open / no PR | Nudges | Runaway | Rating | Change failure | Rework | Restore h |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Development lead | 3 | 38k | 1 | 0 | — | — | — | 0 / 0 / 1 / 2 | 1 (status checks 1) | 0 | — | — | 33% | — |
| Product lead | 3 | 50k | 0 | 0 | — | — | — | 0 / 0 / 0 / 3 | 0 | 0 | — | — | 0% | — |
| Artifact steward | 1 | 3k | 0 | 0 | — | — | — | 0 / 0 / 0 / 1 | 0 | 0 | — | — | 0% | — |
| Backlog steward | 1 | 3k | 0 | 0 | — | — | — | 0 / 0 / 0 / 1 | 0 | 0 | — | — | 0% | — |
| **All** | 8 | 94k | 1 | 0 | — | — | — | 0 / 0 / 1 / 7 | 1 (status checks 1) | 0 | — | — | 12% | — |

## Last 7 days

| Agent | Tasks | Output tokens | PRs opened | Merged | Wait median h | Wait mean h | Conversion | Closed / reverted / open / no PR | Nudges | Runaway | Rating | Change failure | Rework | Restore h |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Product lead | 4 | 53k | 0 | 0 | — | — | — | 0 / 0 / 0 / 4 | 0 | 0 | — | — | 0% | — |
| Development lead | 3 | 38k | 1 | 0 | — | — | — | 0 / 0 / 1 / 2 | 1 (status checks 1) | 0 | — | — | 33% | — |
| Artifact steward | 1 | 3k | 0 | 0 | — | — | — | 0 / 0 / 0 / 1 | 0 | 0 | — | — | 0% | — |
| Backlog steward | 1 | 3k | 0 | 0 | — | — | — | 0 / 0 / 0 / 1 | 0 | 0 | — | — | 0% | — |
| **All** | 9 | 97k | 1 | 0 | — | — | — | 0 / 0 / 1 / 8 | 1 (status checks 1) | 0 | — | — | 11% | — |

## Outcomes over 30 days

Merged 0, reverted 0, hotfixes 0: change failure —, rework 18% (3 of 17 finished), time to restore median —.

## Context compactions by model and effort

Runs ended in the last 7 days; a long run has 46 turns or more. A compaction drops most of the context and the run goes on from a summary and its anchor.

| Model | Effort | Runs | Compactions | Per run | Runs compacted | Long runs | Per long run |
|---|---|---|---|---|---|---|---|
| claude-opus-5-5 | high | 19 | 0 | 0 | 0 | 0 | — |
| claude-sonnet-5-5 | low | 1 | 0 | 0 | 0 | 0 | — |

## Runaway runs

Usual run here: 90th percentile 12k output tokens, 24 turns.

- None.

## Sessions the owner rated

Score of 5 and the owner's note; the lowest first. Find why each low one went badly.

- None rated.

## Flow efficiency by department

Work as a share of task time that was not «off» (owner: waits for the owner, including finished turns whose questions were open), per week from Monday, the latest first.

| Department | 2026-11-30 | 2026-11-23 | 2026-11-16 | 2026-11-09 |
|---|---|---|---|---|
| development | 1% (21 h; owner 98%) | — | 0% (36.6 h; owner 0%) | 0% (63 h; owner 0%) |
| product | 1% (16.6 h; owner 0%) | 5% (2.14 h; owner 93%) | 0% (156 h; owner 1%) | 0% (636 h; owner 0%) |

## What hangs now

- offline: «Anton MacBook Air Old» (member-1cf130e8): Anton MacBook Air Old silent since 01.12 05:59
- offline: «Roman Dubina's Mac» (member-4c77dcbf): Roman Dubina's Mac silent since 13.10 19:51
- offline: «Gera Skalski's Mac» (member-c20323c4): Gera Skalski's Mac silent since 22.10 16:09
- offline: «Gera Skalski's Mac» (member-d7405858): Gera Skalski's Mac silent since 22.10 15:59
- offline: «Irina's Mac» (member-fd1d09bf): Irina's Mac silent since 01.12 04:14

## Quality by agent and model

The owner's ratings, grade verdicts, the claims judge and the Academy on real work, per model the run used; each figure with its sample (n). Small samples and harder tasks mislead: a report, not a routing rule.

| Agent | Model | Rating (n) | As is (n) | Claims checked: confirmed / unseen / contradicted | Exams: score (n) |
|---|---|---|---|---|---|
| Product lead | claude-opus-5-5 | — | — | 4: 2 / 1 / 0 | — |
| Development lead | claude-opus-5-5 | — | — | 2: 4 / 0 / 0 | — |
| Development lead | claude-sonnet-5-5 | — | — | 1: 1 / 0 / 0 | — |
| Artifact steward | claude-opus-5-5 | — | — | 1: 1 / 0 / 0 | — |
| Backlog steward | claude-opus-5-5 | — | — | 1: 0 / 0 / 0 | — |

## Quality under load

Outcomes by how many other runs were going as a run started (last 30 days): on its subscription, on its Mac and of its agent; each figure with its sample (n). Ratings, «as is» and claims count for the run they judged. A report: no cap changes by itself.

| Load | Other runs | Runs | Failed | Stopped by you | Rating (n) | As is (n) | Claims contradicted (n) |
|---|---|---|---|---|---|---|---|
| Same subscription | 0 | 16 | 0% | 0% | — | — | 0% (6) |
| Same subscription | 1 | 12 | 0% | 0% | — | — | 0% (4) |
| Same subscription | 2–3 | 10 | 0% | 0% | — | — | 0% (3) |
| Same Mac | 0 | 24 | 0% | 0% | — | — | 0% (9) |
| Same Mac | 1 | 9 | 0% | 0% | — | — | 0% (2) |
| Same Mac | 2–3 | 5 | 0% | 0% | — | — | 0% (2) |
| Same agent | 0 | 23 | 0% | 0% | — | — | 0% (7) |
| Same agent | 1 | 8 | 0% | 0% | — | — | 0% (2) |
| Same agent | 2–3 | 6 | 0% | 0% | — | — | 0% (3) |
| Same agent | 4–7 | 1 | 0% | 0% | — | — | 0% (1) |

### All projects

| Load | Other runs | Runs | Failed | Stopped by you | Rating (n) | As is (n) | Claims contradicted (n) |
|---|---|---|---|---|---|---|---|
| Same subscription | 0 | 1581 | 2% | 0% | — | — | 2% (284) |
| Same subscription | 1 | 1005 | 2% | 0% | — | — | 1% (152) |
| Same subscription | 2–3 | 881 | 2% | 0% | — | — | 3% (231) |
| Same Mac | 0 | 1412 | 2% | 0% | — | — | 2% (253) |
| Same Mac | 1 | 986 | 2% | 0% | — | — | 2% (163) |
| Same Mac | 2–3 | 978 | 2% | 0% | — | — | 2% (223) |
| Same Mac | 4–7 | 91 | 1% | 0% | — | — | 4% (28) |
| Same agent | 0 | 936 | 2% | 0% | — | — | 4% (178) |
| Same agent | 1 | 290 | 0% | 0% | — | — | 2% (53) |
| Same agent | 2–3 | 151 | 1% | 0% | — | — | 2% (40) |
| Same agent | 4–7 | 13 | 0% | 0% | — | — | 0% (4) |


## Runs by agent, model and effort

Runs ended in the last 7 days, each once, as the hub noted them.

| Agent | Model | Effort | Runs | Output tokens |
|---|---|---|---|---|
| Product lead | claude-opus-5-5 | high | 10 | 50k |
| Development lead | claude-opus-5-5 | high | 7 | 29k |
| Artifact steward | claude-opus-5-5 | high | 1 | 3k |
| Backlog steward | claude-opus-5-5 | high | 1 | 3k |
| Development lead | claude-sonnet-5-5 | low | 1 | 1k |
## Owner stops per backlog item

Decisions you made for one item (cards and design decisions), items done in the last 14 days against the 14 before; a large item counts with its slices.

| Items | Last 14 days | 14 days before |
|---|---|---|
| Small | 0 (n=1) | — (n=0) |
| Large | — (n=0) | — (n=0) |
