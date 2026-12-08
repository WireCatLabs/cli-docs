---
title: "Сравнение с другими инструментами"
---

<a id="features" />
<a id="when-another-tool-fits-better" />

Выберите, как ИИ-агент будет работать с CRM Битрикс24, под свою задачу. Одни инструменты работают в облаке, и на
компьютер ничего ставить не нужно. `b24` хранит копию сделок и лидов на вашем компьютере, так что агент читает их даже
без интернета.

`b24` подойдет, если вы хотите держать сделки у себя и сами решать, что агенту можно делать. Vibecode MCP подойдет, если
кроме продаж нужны задачи и чаты. Zapier MCP подойдет, если нужен Битрикс24 в ChatGPT или Claude в браузере без
установки.

Инструменты:

- **b24**, этот инструмент. Хранит на вашем компьютере копию сделок, лидов и клиентов тех пользователей, которых вы
  выбрали, и для каждого действия решает, что может агент. Входит через входящий вебхук портала или через локальное
  приложение, которое вы создаете на портале.
- **[Vibecode MCP](https://vibecode.bitrix24.com/docs-content-en/mcp.md)**, собственный MCP-сервер Битрикс24 на
  его Vibecode API, с 53 инструментами для всей платформы (npm `@bitrix24/mcp-vibecode-api`, выпуск 3.4.1 от
  6 ноября 2026 года, на 12 ноября 2026 года он последний).
- **[Zapier MCP](https://zapier.com/mcp/bitrix24-crm-new)**, MCP-сервер Zapier в облаке, с приложением Bitrix24 CRM.
  Каждый вызов инструмента расходует две задачи Zapier.
- **[MCP Bridge](https://www.bitrix24.com/apps/app/hub_despachos_y_pyme.mcp_bridge_ai_for_bitrix24/)**, облачный
  MCP-коннектор из Маркета Битрикс24, его сделала компания-партнер (620 установок на 12 ноября 2026 года).
- **[bitrix24-mcp-server](https://github.com/gunnit/bitrix24-mcp-server)**, MCP-сервер с открытым кодом для всей
  CRM с наибольшим числом звезд (35 звезд, последнее изменение в июле 2025 года).

`b24`, Vibecode MCP и bitrix24-mcp-server вызывают REST API портала. Облачному порталу в зоне .ru для этого нужна
подписка «BitrixGPT + Маркетплейс», она доступна на платных тарифах
([справка Битрикс24](https://helpdesk.bitrix24.ru/open/27018478/)).
Международная документация Битрикс24 дает REST API тарифам линейки Vibe+ и 15-дневному пробному периоду, но не
тарифам Essentials ([страница Битрикс24](https://apidocs.bitrix24.com/first-steps/access-to-rest-api.html)).
Приложение для Zapier тоже работает только на платных тарифах ([его страница](https://www.bitrix24.pl/apps/app/integrations24.zapierbitrix24crm/)).

✅ да · 🟡 частично · ❌ нет · ➖ нет в документации · n/a неприменимо

Оценки взяты из документации, страниц в каталогах и исходного кода каждого инструмента и проверены в ноябре 2026 года.
Инструмент может уметь больше, чем говорят его страницы.

## Функции

| Задача | b24 | [Vibecode MCP](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | [Zapier MCP](https://zapier.com/mcp/bitrix24-crm-new) | [MCP Bridge](https://www.bitrix24.com/apps/app/hub_despachos_y_pyme.mcp_bridge_ai_for_bitrix24/) | [bitrix24-mcp-server](https://github.com/gunnit/bitrix24-mcp-server) |
|---|:-:|:-:|:-:|:-:|:-:|
| **Найти и прочитать** | | | | | |
| Открытые сделки одной стадии или воронки | ✅ | [✅](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | [🟡](https://zapier.com/mcp/bitrix24-crm-new) | [✅](https://www.bitrix24.com/apps/app/hub_despachos_y_pyme.mcp_bridge_ai_for_bitrix24/) | [✅](https://github.com/gunnit/bitrix24-mcp-server/blob/2544df3b1c6db12ff6e34a819638dff1a3550b92/src/tools/index.ts#L470-L500) |
| Воронка: сколько сделок дошло до каждой стадии | ✅ | [✅](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | ➖ | ➖ | ➖ |
| Читать сделки и лиды без интернета | ✅ | ➖ | ➖ | ➖ | ➖ |
| Найти сделку или лид по слову из названия | ✅ | [✅](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | [🟡](https://zapier.com/mcp/bitrix24-crm-new) | ➖ | ➖ |
| Один поиск по сделкам и по сообщениям и заметкам из других ваших инструментов | ✅ | ➖ | ➖ | ➖ | ➖ |
| Свои поля портала, с названиями и вариантами | ✅ | [✅](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | [🟡](https://www.bitrix24.pl/apps/app/integrations24.zapierbitrix24crm/) | ➖ | ➖ |
| Читать товары и сотрудников | ✅ | [✅](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | ➖ | ➖ | [🟡](https://github.com/gunnit/bitrix24-mcp-server/blob/2544df3b1c6db12ff6e34a819638dff1a3550b92/src/tools/index.ts#L805) |
| Выгрузить сделки, лиды, контакты или компании в CSV-файл для таблицы | ✅ | ➖ | ➖ | ➖ | ➖ |
| **Изменить CRM** | | | | | |
| Создать и изменить сделку или лид | ✅ | [✅](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | [✅](https://zapier.com/apps/bitrix24-crm-new/integrations) | [🟡](https://www.bitrix24.com/apps/app/hub_despachos_y_pyme.mcp_bridge_ai_for_bitrix24/) | [✅](https://github.com/gunnit/bitrix24-mcp-server/blob/2544df3b1c6db12ff6e34a819638dff1a3550b92/src/tools/index.ts#L79-L147) |
| Создать и изменить контакты и компании | ✅ | [✅](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | [✅](https://zapier.com/apps/bitrix24-crm-new/integrations) | [🟡](https://www.bitrix24.com/apps/app/hub_despachos_y_pyme.mcp_bridge_ai_for_bitrix24/) | [✅](https://github.com/gunnit/bitrix24-mcp-server/blob/2544df3b1c6db12ff6e34a819638dff1a3550b92/src/tools/index.ts#L6-L78) |
| Перевести сделку на стадию по ее названию | ✅ | [🟡](https://unpkg.com/@bitrix24/mcp-vibecode-api@3.4.1/dist/tools/entities.js) | ➖ | ➖ | [🟡](https://github.com/gunnit/bitrix24-mcp-server/blob/2544df3b1c6db12ff6e34a819638dff1a3550b92/src/tools/index.ts#L142) |
| Закрыть сделку как выигранную или проигранную одним шагом | ✅ | [🟡](https://unpkg.com/@bitrix24/mcp-vibecode-api@3.4.1/dist/tools/entities.js) | ➖ | ➖ | [🟡](https://github.com/gunnit/bitrix24-mcp-server/blob/2544df3b1c6db12ff6e34a819638dff1a3550b92/src/tools/index.ts#L142) |
| Удалить сделку или лид | ✅ | [✅](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | ➖ | [🟡](https://www.bitrix24.com/apps/app/hub_despachos_y_pyme.mcp_bridge_ai_for_bitrix24/) | [❌](https://github.com/gunnit/bitrix24-mcp-server/blob/2544df3b1c6db12ff6e34a819638dff1a3550b92/src/tools/index.ts) |
| Заполнить пользовательское поле по его названию | ✅ | ➖ | ➖ | ➖ | ➖ |
| Вызвать любой другой метод Битрикс24 | ✅ | [🟡](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | ➖ | ➖ | ➖ |
| **Агенты и безопасность** | | | | | |
| Оставить агенту только чтение | ✅ | [✅](https://vibecode.bitrix24.com/docs-content-en/keys-auth/access-mode.md) | [🟡](https://zapier.com/mcp) | ➖ | ➖ |
| Для каждого действия выбрать: разрешить, спросить или запретить | ✅ | [🟡](https://vibecode.bitrix24.com/docs-content-en/keys-auth.md) | [🟡](https://zapier.com/mcp) | ➖ | ➖ |
| Перед удалением спрашивает | 🟡 | [🟡](https://unpkg.com/@bitrix24/mcp-vibecode-api@3.4.1/dist/tools/entities.js) | ➖ | ➖ | n/a |
| Методы, которые пишут людям или запускают бизнес-процессы, запрещены, пока вы их не разрешите | ✅ | [🟡](https://vibecode.bitrix24.com/docs-content-en/keys-auth.md) | ➖ | ➖ | ➖ |
| Передать запись другому сотруднику нельзя, пока вы это не разрешите | ✅ | ➖ | ➖ | ➖ | ➖ |
| Увидеть, что сделает запись, не выполняя ее | ✅ | ➖ | ➖ | ➖ | ➖ |
| Запись не отправляется дважды, если ответ потерялся | ✅ | ➖ | ➖ | ➖ | ➖ |
| Вебхук или ключ хранится в системном хранилище ключей | ✅ | ➖ | n/a | n/a | ➖ |
| **Подготовка** | | | | | |
| Несколько порталов, каждый назван в команде | ✅ | [🟡](https://vibecode.bitrix24.com/docs-content-en/keys-auth.md) | ➖ | ➖ | ➖ |
| Работает из ChatGPT или Claude в браузере | 🟡 | [🟡](https://vibecode.bitrix24.com/docs-content-en/mcp.md) | [✅](https://zapier.com/mcp) | [✅](https://www.bitrix24.com/apps/app/hub_despachos_y_pyme.mcp_bridge_ai_for_bitrix24/) | [🟡](https://github.com/gunnit/bitrix24-mcp-server/blob/2544df3b1c6db12ff6e34a819638dff1a3550b92/server.js#L91) |

| | b24 | Vibecode MCP | Zapier MCP | MCP Bridge | bitrix24-mcp-server |
|---|---|---|---|---|---|
| Установить | npm, Node 22.16+ или 24+ | npm, Node 20.18.1+ в [его пакете](https://unpkg.com/@bitrix24/mcp-vibecode-api@3.4.1/package.json), 18+ в документации | не нужно: в облаке | из Маркета Битрикс24 | из исходного кода |
| Лицензия | Apache-2.0 | MIT | закрытый сервис | закрытый сервис | MIT в `package.json`, файла лицензии нет |
| Цена | бесплатно, при доступе к REST API | бесплатно, при доступе к REST API | две задачи Zapier за вызов, на платном тарифе Битрикс24 | бесплатно, с платными дополнениями | бесплатно, при доступе к REST API |

Пояснения к столбцу `b24`:

- **Вход.** Входящий вебхук действует от имени сотрудника, который его создал. Локальное приложение действует от
  имени сотрудника, который входит через браузер, и `b24` сам обновляет его токены. И то и другое хранится в
  системном хранилище ключей, а на компьютере без него в закрытом файле. См. [вход](./installation.md#sign-in).
- **Только чтение.** `WCB24_READ_ONLY=1` запрещает любую запись, что бы ни говорили настройки. Уровень `readonly` делает
  то же для одного ключа. Без них в новом профиле агент может создавать, менять, переводить по стадиям и
  закрывать сделки и лиды.
- **Разрешить, спросить или запретить.** У каждой команды свой ключ разрешения, например `deals.delete` или
  `leads.move`, со значением `allow`, `ask`, `readonly` или `deny` в [настройках](./configuration.md#permissions).
  `mcp serve --permission` делает ключ строже только для одного сервера. Агент через MCP не может менять эти
  настройки.
- **Перед удалением спрашивает** в терминале. Через MCP отвечать некому, поэтому `ask` пропускает агента, и эта
  строка отмечена как частично. Чтобы агент не мог удалять, поставьте `deals.delete` и `leads.delete` в `deny`.
  Удалять вообще может только администратор Битрикс24. Всем остальным `b24` запрещает любое удаление, изменение,
  которое стирает поле, отвязку и слияние дублей, что бы ни говорили настройки. См.
  [разрешения](./permissions.md#checks-that-hold-whatever-the-permissions-say).
- **Сообщения и бизнес-процессы.** `api call` запрещает методы, которые пишут людям, публикуют, запускают
  бизнес-процессы или создают задачи, пока вы их не разрешите. Смена стадии все равно может запустить роботов
  портала, а они могут написать вашим клиентам. Если на вашем портале есть такие роботы, поставьте `deals.move` и
  `leads.move` в `readonly` или `deny`, прежде чем дать профиль агенту, ведь `ask` останавливает перевод только в
  терминале. См. [разрешения](./permissions.md#stage-changes-start-the-portals-robots).
- **Другой сотрудник.** Битрикс24 сообщает сотруднику, когда ему передают запись, поэтому `--owner` с другим
  сотрудником запрещен, пока вы не поставите `crm.assign-others` в `allow`.
- **Без интернета.** `sync` копирует в локальное хранилище воронки, а еще сделки и лиды выбранных вами пользователей
  Битрикс24 вместе с их клиентами. `deals`, `leads`, `pipelines` и `stages` читают это хранилище, в том числе с
  `--offline`. `people`, `organizations`, `products` и `users` всегда обращаются к порталу. Пока вы не выбрали, чьи
  сделки копировать, синхронизация ничего не копирует, и всю CRM она не копирует никогда. См.
  [чьи сделки и лиды](./usage.md#whose-deals-and-leads).
- **Один поиск.** `search all` находит сделки и лиды по словам названия рядом с сообщениями, заметками и событиями,
  которые сохранили другие инструменты WireCat на том же компьютере, без интернета. При `deals.list: deny` он
  не ищет сделки, при `leads.list: deny` не ищет лиды, и называет, что пропустил.
- **CSV.** `deals`, `leads`, `people` и `organizations list --format csv` выводят одну страницу таблицей для
  электронной таблицы, каждое пользовательское поле под своим названием, а `--json=a,b` выбирает столбцы. Это для вас
  в терминале. Ни один MCP-инструмент этого не предлагает, агент читает ответ в JSON.
- **Пользовательские поля по названию.** Сделки, лиды, контакты и компании принимают пользовательское поле по
  названию или коду, а вариант списка по названию. Сделки и лиды берут названия из последнего `sync`.
- **Запись отправляется один раз.** Запись, на которую не пришел ответ, не отправляется снова. Она заканчивается
  `outcome_unknown` со своим `operation_id`. Проверьте портал, прежде чем повторять ее, потому что Битрикс24 выполнит
  повтор второй раз.
- **Только один вызов.** `api call` оставлен для вас в терминале, и ни один инструмент MCP его не предлагает. Лиды,
  контакты и компании он читает только для администратора Битрикс24.
- **ChatGPT или Claude в браузере.** `mcp serve --http` отдает инструмент через HTTPS-туннель, который вы настраиваете и
  держите сами, поэтому эта строка отмечена как частично. См. [MCP](./mcp.md#chatgpt-and-claude-in-the-browser).
- **Скорость и стоимость по сравнению с браузерным агентом.** `b24` обращается к REST API портала, читает свою копию и
  браузер не открывает. Измерений по сравнению с браузерным агентом не опубликовано, поэтому эта страница ничего
  не утверждает.

## Когда другой инструмент подходит лучше

- **Zapier MCP**, если вам нужен Битрикс24 в ChatGPT или Claude в браузере и ничего не нужно запускать на своем
  компьютере.
- **MCP Bridge**, если вашей команде нужен один коннектор из Маркета Битрикс24, для CRM и для задач.
- **Vibecode MCP**, если вам нужно больше, чем данные продаж, например задачи, чаты и бизнес-процессы, через
  собственный сервер Битрикс24.

Если `b24` подходит, начните с [установки](./installation.md). Чтобы работать с ним через агента, см.
[использование](./usage.md).
