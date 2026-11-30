---
type: fact
key: backlog-phase2-items-not-duplicates
status: active
author: Antons-MacBook-Pro · task 2636ba49752d
date: 2026-11-30
review_by: 2026-12-07
---
# Ревью бэклога 19.10–30.11: 20 открытых пунктов, дублей и противоречий нет

Ревью бэклога 30.11 (backlog_review): те же 20 открытых пунктов, что 17.11 и 23.11 (19 ready/proposed и 1 взятый, 20261015-item-6c75, задача 6cfdf9dcd13c). Выполненных за 30 дней нет. Дублей и противоречий нет, ничего не слито и не снято. main не изменился с 23.10 (c13d6ef), AGENTS.md и CLAUDE.md в main нет. PR: #12 (ACL Windows, 0.3.2), #14 (setup-node 7.1.0), #15 (scrapers 6.13.0), #16 (@puppeteer/browsers 3.2.7, мажор) открыты; #13 закрыт. Текст 8235 всё ещё называет PR #8 и #10 (актуальны #15 и #16), заголовок eb34 — «0.3.x» вместо 0.4.0 из фазы 2: это правки текста, не дубли и не противоречия. Пары, признанные разными: 8235 и eb34; 8720 и 6c75; 68e5 ни с чем; в «Агентной обвязке» 559b и d2e5, 581f и f0c0, f0c0 и fda6, 0ba7 и 559b, 2dec и aee3, bb76 и 3a07, 3a07 и c911, 3c99 и aee3; правила для AGENTS.md в 3c99, 5f69, 6846 и 581f разные, структуру файла задаёт eb5c. Проверено 30.11: git fetch + git log/ls-tree origin/main, gh pr list --state all.
