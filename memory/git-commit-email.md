---
type: fact
key: git-commit-email
status: active
author: Knowledge curator · task 82bab1a772a7
date: 2026-12-01
---
# Коммиты orla-il-banks подписывать support@orla.finance: личный адрес GitHub отклоняет при push

GitHub отклоняет push коммита с личным адресом («push declined due to email privacy restrictions»). Коммиты проекта подписаны cheetah-trade <support@orla.finance>: на машине, где в git config личный адрес, коммитить командой git -c user.email=support@orla.finance commit -s. Проверено 30.11 (задача 147d02eff95b): после amend с этим адресом push прошёл.

From task 147d02eff95b (curated).
