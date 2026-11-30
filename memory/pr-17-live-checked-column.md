---
type: fact
key: pr-17-live-checked-column
status: active
author: Antons-MacBook-Pro-2 · task 147d02eff95b
date: 2026-11-30
---
# PR #17 orla-il-banks: колонка Live-checked, черновик поверх PR #12, CI зелёный (30.11)

30.11 (задача 147d02eff95b, пункт …-eb34). PR cheetah-trade/orla-il-banks#17 — черновик, base claude/windows-profile-acl (ветка PR #12 с релизом 0.3.2), head codex/hub-147d02eff95b. Меняет только README.md (колонка Live-checked у всех 17 строк, все «not yet», как в Results docs/live-check.md), docs/live-check.md и новый test/docs.test.js: колонка README = Results, id = COMPANIES, все orla-il-banks@<версия> = package.json. CI #17 зелёный (check, desktop macos-15/windows-2025, docker, signed-off), mergeable; #12 CLEAN. Из черновика агент не выводит без да владельца (права: PR к влитию только черновиком). Порядок после да: перевести #17 в ready, владелец вливает #12, потом #17 (base переедет на main при удалении ветки #12), тег v0.3.2 на голове main. Коммиты подписывать support@orla.finance: личный адрес GitHub отклоняет.
