---
title: "Если что-то пошло не так"
---

Вход не прошел, календаря нет или команда отклонена. Большинство исправлений занимает минуту: найдите то, что видите,
выполните исправление, затем снова запустите свою команду. Если теперь она отвечает без ошибки, исправление сработало.

**На этой странице:**

1. [Установка и настройки](#setup-and-settings)
2. [Синхронизация и пропавшие события](#sync-and-missing-events)
3. [Проблемы со входом](#sign-in-problems)
4. [Если все еще не работает](#if-it-still-does-not-work)

## Установка и настройки

| Симптом | Что делать |
| --- | --- |
| Непонятно, что настроено | Запустите `gcal doctor`. Он не читает связку ключей и не обращается к сети. |
| `gcal` не найден | Откройте новый терминал и проверьте, что глобальная папка npm есть в `PATH`. |
| «name a profile» | Поставьте профиль первым словом, как в `gcal personal config show`, или задайте `GCAL_PROFILE`. |
| Файл настроек не читается | `doctor` перечисляет все проблемы файла в `config.issues`. Выполните `config unset`, который предлагается для каждой, или исправьте файл вручную. |
| `doctor` показывает `files.problems` | Другие пользователи компьютера могут читать `config.json` или заходить в его папку. Выполните каждую команду `chmod`, которую `doctor` выводит после «to make it private:». Сам `doctor` права файлов не меняет. |
| `profile.wrong-account` или `profile.same-account` | У каждого аккаунта Google один профиль. Используйте профиль, который уже есть у этого аккаунта, или новое имя профиля для нового аккаунта. |
| `oauth.not-saved` | Файл со входом (`credentials.json` в папке настроек; его используют `--credential-storage file` и любой запуск, когда связка ключей не работает) существует, но не читается как файл со входом. Уберите его в сторону и войдите снова. |
| Запись отклонена | Ее запрещают разрешения профиля или `GCAL_READ_ONLY`; см. [настройки](./configuration.md#permissions). |

## Синхронизация и пропавшие события

| Симптом | Что делать |
| --- | --- |
| Нет календаря, к которому вам открыли доступ | Сначала синхронизируются только ваши собственные календари. Запустите `gcal personal calendars list`, найдите id календаря, затем `gcal personal calendars sync 3` с этим id. Следующий `sync` скопирует его события. |
| Нет события старше года или дальше трех месяцев вперед | Копия охватывает только этот промежуток. Ищите в самом Google: `gcal personal search events --backend server quarterly review`. |
| Синхронизация отвечает `state: "partial"` | Большая первая синхронизация продолжается за несколько запусков. Запускайте команду, которой заканчивается ответ, — тот же `sync`, — пока состояние не перестанет быть `partial`. Между запусками ничего не теряется. |
| Синхронизация отвечает `meta.complete: false` с проблемой `sync.partial` | Один календарь или лента не синхронизировались, а остальные сохранились. `hint` называет те, что не прошли. Запустите `sync` снова, это безопасно. |
| `calendars busy` выводит человека в `unknown` | Его календарь не открыт ни вам, ни вашей организации, поэтому Google не показывает, когда он занят. Попросите его открыть календарь или выбирайте время по промежуткам остальных. |
| Новое событие не видно в `events list` | Список читает копию на вашем компьютере. Запустите `gcal personal sync`, затем снова выведите список. |

## Проблемы со входом

Они возникают, когда вы [создаете свое приложение Google](./installation.md#make-your-own-google-app) и входите через
него. Строка со словами «в браузере» — это страница Google; остальные тексты выводит `gcal`.

| Симптом | Причина и решение |
| --- | --- |
| `doctor` показывает `oauth_client.client: null` | `doctor` называет причину: обычно задан `GCAL_GOOGLE_CLIENT_SECRET` без `GCAL_GOOGLE_CLIENT_ID`. Задайте и ID или уберите секрет, чтобы `gcal` входил через приложение WireCat. Профиль, который уже вошел, продолжает работать: его вход хранит свое приложение. |
| «your Google app has no secret here» | Вы назвали свое приложение через `--client-id`, `GCAL_GOOGLE_CLIENT_ID` или `google_client_id`, но `GCAL_GOOGLE_CLIENT_SECRET` не задан. Google не пускает приложение Desktop app без секрета: задайте его или передайте `--client-file`. |
| «the client file can be read by other users of this computer» | Выполните `chmod 600` из сообщения, затем снова `session start`. |
| «could not read a Desktop app OAuth client JSON from the client file» | Это не файл клиента Desktop app. У файла клиента **Web application** другое устройство. Создайте в Google Cloud Console клиент типа **Desktop app** ([шаг 6](./installation.md#6-make-the-client-and-download-its-file)) и передайте его файл. |
| Google показывает в браузере `redirect_uri_mismatch` | `GCAL_GOOGLE_CLIENT_ID` указывает на клиент Web application. `gcal` входит через локальный адрес на вашем компьютере, а его разрешает только клиент Desktop app. Создайте клиент Desktop app и используйте его ID и секрет. |
| Google показывает в браузере `deleted_client` или `invalid_client` или пишет, что клиент не найден | Клиент удален, или ID клиента неверный. Google может восстановить удаленный клиент в течение 30 дней; иначе создайте новый клиент ([шаг 6](./installation.md#6-make-the-client-and-download-its-file)). |
| «Google sign-in was refused (HTTP …)» сразу после того, как вы разрешили доступ | Google отказал клиенту, когда `gcal` запрашивал вход. Чаще всего секрет клиента не подходит к ID клиента, например после добавления нового секрета. Скачайте файл с текущим секретом и передайте его снова. |
| Google в браузере блокирует вход, потому что приложение не проверено или у вас нет доступа, а `gcal` завершается с «Google sign-in timed out» | Приложение в режиме **Testing**, а этот аккаунт Google не тестовый пользователь. Добавьте его в **Audience → Test users** ([шаг 4](./installation.md#4-audience)) или опубликуйте приложение, затем снова запустите `session start`. |
| «Google sign-in was declined» | Вы нажали **Cancel** на странице Google. Снова запустите `session start` и разрешите доступ. |
| Google показывает страницу «unverified app» | Ваше собственное приложение не проходило проверку Google, а для личного использования она не нужна. Нажмите на странице ссылку, ведущую дальше к приложению. Если Google не пускает через приложение WireCat, используйте свое приложение ([шаги](./installation.md#make-your-own-google-app)). |
| «Google did not grant read access to Calendar» (`oauth.scope-missing`) | На странице согласия Google можно снять галочку с Календаря. Снова запустите `session start` и оставьте ее. С `--grant write` — «Google did not grant the write permission»: оставьте отмеченным и доступ к событиям. |
| «the Google Meet API is turned off for this OAuth project» | В проекте вашего приложения выключен Meet API. [Включите его](https://console.cloud.google.com/apis/library/meet.googleapis.com), подождите несколько минут и снова выполните `meetings sync`. |
| «this profile signed in without access to Google Meet» (`oauth.scope-missing`, право `meetings`) | Выполните `session start --grant …` из сообщения. В нем названы и права, которые у профиля уже есть, потому что новый вход их заменяет. |
| «Google Meet has not finished the transcript yet» | Google делает расшифровку после звонка. `meetings sync` оставляет звонок в очереди и прочитает его в следующий раз; ничего делать не нужно. Если звонок держит синхронизацию 25 дней, ее ответ скажет об этом: Google удаляет звонок через 30 дней после его окончания. |
| «the Google Calendar API is turned off for this OAuth project» | Вход прошел, но Calendar API в проекте выключен. [Включите его](https://console.cloud.google.com/apis/library/calendar-json.googleapis.com) в проекте своего клиента, подождите несколько минут и повторите команду. |
| «Google sign-in was refused (HTTP 400); run gcal personal session start again» (`oauth.expired`) через неделю после входа | Ваше приложение в режиме **Testing**, где вход заканчивается через 7 дней после согласия ([пояснение Google](https://developers.google.com/identity/protocols/oauth2#expiration)). Снова запустите `session start`. Чтобы это прекратилось, опубликуйте приложение: см. [шаг 4](./installation.md#4-audience). |

## Если все еще не работает

Запустите `gcal doctor` и сохраните его ответ, код ошибки и имя профиля, затем
[создайте issue](https://github.com/WireCatLabs/gcal-cli/issues). Никогда не вставляйте в обращение в поддержку токен,
пароль или личное содержимое.
