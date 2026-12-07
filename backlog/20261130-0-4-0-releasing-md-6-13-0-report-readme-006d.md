---
type: backlog
id: 20261130-0-4-0-releasing-md-6-13-0-report-readme-006d
department: development
status: proposed
take: owner
priority: normal
author: Antons-MacBook-Pro · task 9f7b7097a334
date: 2026-11-30
task: 
after: 20261019-israeli-bank-scrapers-releasing-md-8235,20261019-item-8720
goal: 
epic: Фаза 2: свежая версия и первый запуск сам
rank: 
found_in: 20261015-live-checked-readme-0-3-x-1-eb34
updated: 2026-11-30T08:31:27Z
stale: Untouched since 30 Nov: approve it or drop it
cod: value 4 · urgency 3 · risk 2 · size 2
cod_by: Development lead · task 5d2bc1b17394
cod_note: Без релиза 6.13.0 и report не доходят до клиента (цель фазы 2 к 11.12); зависит от 8235 и 8720; типовой релиз по RELEASING.md, риск низкий.
---
# Релиз 0.4.0 по RELEASING.md: библиотека 6.13.0, команда report и прогон владельца в README

Для кого: человек, который выбирает, ставить ли пакет и какой банк подключать, и тот, у кого банк не сработал. Почему: пункт …-eb34 выпускает 0.3.2 (PR #12 + PR #17), а поднятие библиотеки (…-8235) и команда report (…-8720) по своим рамкам релиз не делают — без этого пункта они так и останутся в main, не дойдя до клиента. Что сделать: один релизный PR 0.4.0 по RELEASING.md после того, как 8235 и 8720 в main: версия в package.json и npm-shrinkwrap.json, все npx orla-il-banks@… в README, docs/live-check.md и шаблоне GitHub Actions; CHANGELOG/заметки к выпуску; в Results docs/live-check.md и колонке Live-checked README — прогон владельца (дата, банк, версия пакета и библиотеки) из его отчёта, у банков, которые меняла библиотека между версиями (max в 6.13.0), отметка «not yet» до перепроверки. Тег ставит владелец (одно да). Вне рамки: новые банки, рассылка приглашения, телеметрия.

## Acceptance criteria

- Один PR поднимает версию до 0.4.0; версия в README, docs/live-check.md, шаблоне Actions и package.json совпадает (test/docs.test.js зелёный)
- Results в docs/live-check.md и колонка Live-checked в README совпадают; прогон владельца записан с датой и версиями, или в PR сказано, что отчёта нет
- Банки, которые меняла библиотека после проверки (по заметкам к выпуску), помечены «not yet» до перепроверки
- Заметки к выпуску называют команду report и поднятие israeli-bank-scrapers до 6.13.0
- npm run check и npm test зелёные на macOS, Windows и Docker; после тега npm view orla-il-banks version = 0.4.0
