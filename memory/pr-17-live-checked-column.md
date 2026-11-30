---
type: fact
key: pr-17-live-checked-column
status: active
author: Antons-MacBook-Pro-2 · task 147d02eff95b
date: 2026-11-30
---
# PR #17 orla-il-banks: колонка Live-checked в README, черновик поверх PR #12 (30.11)

30.11 (задача 147d02eff95b, пункт …-eb34). PR cheetah-trade/orla-il-banks#17, черновик, base = claude/windows-profile-acl (ветка PR #12, релиз 0.3.2), head codex/hub-147d02eff95b. Меняет только README.md (колонка Live-checked у всех 17 строк Supported, все «not yet», как в Results docs/live-check.md), docs/live-check.md (пояснение к Results) и новый test/docs.test.js: README-колонка равна Results, id равны COMPANIES, все orla-il-banks@<версия> в README, docs/live-check.md и шаблоне Actions равны package.json. Своего поднятия версии нет: релиз 0.3.2 целиком в #12. Порядок: владелец вливает #12, потом #17 (base сам переедет на main, если ветку #12 удалить), затем тег v0.3.2 на голове main. Локально npm run check чистый, npm test 127/122 pass/0 fail/5 skip. Коммиты проекта подписываются support@orla.finance: личный адрес GitHub отклоняет (email privacy).
