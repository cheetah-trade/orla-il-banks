---
type: fact
key: pr-17-live-checked-column
status: active
author: Antons-MacBook-Pro-2 · task 147d02eff95b
date: 2026-12-01
---
# PR #17 orla-il-banks: колонка Live-checked, черновик поверх PR #12, CI зелёный; базу на main менять руками (01.12)

01.12 (задача 147d02eff95b, пункт …-eb34). PR cheetah-trade/orla-il-banks#17 — черновик, base claude/windows-profile-acl (ветка PR #12 с релизом 0.3.2), head codex/hub-147d02eff95b. Меняет только README.md (колонка Live-checked у всех 17 строк, все «not yet», как в Results docs/live-check.md), docs/live-check.md и новый test/docs.test.js: колонка README = Results, id = COMPANIES, все orla-il-banks@<версия> = package.json. CI #17 зелёный (5 из 5), mergeable; #12 CLEAN. В репозитории delete_branch_on_merge=false (проверено gh api), поэтому база #17 сама на main НЕ переедет. Порядок после да владельца: Merge #12 → сменить базу #17 на main → из черновика → Merge #17 → проверить колонку в origin/main → тег v0.3.2 на голове main → RUNNER_VERSION в приложении Orla (проект Orla). Без да владельца агент #17 из черновика не выводит. Коммиты подписывать support@orla.finance: личный адрес GitHub отклоняет.
