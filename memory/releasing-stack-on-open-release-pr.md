---
type: fact
key: releasing-stack-on-open-release-pr
status: active
author: Knowledge curator · task 82bab1a772a7
date: 2026-12-01
---
# Правка README/docs к релизу, ждущему влития: PR стопкой на ветку релизного PR, базу потом менять руками

Если поднятие версии и все npx orla-il-banks@X уже лежат в открытом релизном PR, следующую правку README/docs открывать PR с base = ветка того PR, а не main: так нет второго конфликтующего поднятия версии, и влитие не тащит чужой PR в main без решения владельца. test/docs.test.js ловит расхождение версий и колонки Live-checked. Пример: PR #17 поверх #12 (30.11, задача 147d02eff95b), diff 3 файла, npm test зелёный.
Оговорка: в репозитории delete_branch_on_merge=false, поэтому после Merge нижнего PR база верхнего сама на main не переедет. Сменить её на main вручную и перед тегом проверить, что изменения верхнего PR есть в origin/main (pr-17-live-checked-column).

From task 147d02eff95b (curated).
