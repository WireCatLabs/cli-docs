---
title: "Gmail со входом через Google"
---

В Gmail можно войти через Google (OAuth) вместо пароля приложения. Новый профиль входит через приложение Google от
WireCat, и заранее ничего создавать не нужно:

```sh
mail gm session start --address me@gmail.com --method oauth
```

Откроется страница Google в браузере. Выберите аккаунт и разрешите доступ. `mail` проверит адрес и войдет в IMAP,
прежде чем что-либо сохранить.

- **Google может показать экран «непроверенное приложение».** Google еще не закончил проверку приложения WireCat.
  Нажмите на этом экране ссылку, которая ведет дальше к приложению, или остановитесь и используйте свое приложение (см.
  ниже). Подробнее на [странице Google о непроверенных приложениях](https://support.google.com/cloud/answer/7454865).
- **Пока проверка не закончена, Google пускает всего 100 новых пользователей.** `mail`, `gcal` и `drive` используют
  одно приложение WireCat, поэтому делят этот лимит. Когда он исчерпан, новые пользователи не могут войти через
  приложение WireCat. У вашего собственного приложения свои лимиты.
- **Администратор Google Workspace может заблокировать приложение** для домена. Тогда используйте свое приложение,
  созданное в этом домене, или пароль приложения.

Пароль приложения это другой способ. Для него нужна двухэтапная аутентификация на аккаунте, а администратор Google
Workspace может отключить пароли приложений. Он обходится без экранов Google, поэтому для нового профиля Gmail без
`--method oauth` `mail` по-прежнему по умолчанию использует пароль приложения.

Вход в Gmail по OAuth использует приложение Google от WireCat, если вы не указали свое. Побеждает первое совпадение:
`--client-file <Desktop client JSON>`, затем `MAIL_GOOGLE_CLIENT_ID` (вместе с `MAIL_GOOGLE_CLIENT_SECRET`), затем
настройка профиля `google_client_id` (ее секрет по-прежнему берется из `MAIL_GOOGLE_CLIENT_SECRET`), затем приложение
WireCat. `mail doctor` показывает, какое из них использует профиль, в поле `oauth_client`. Чтобы создать свое
приложение (около 20 минут, бесплатно), выполните эти шаги.

**На этой странице:**

1. [Проект Google Cloud только для почты](#1-a-google-cloud-project-just-for-mail)
2. [Экран согласия](#2-consent-screen)
3. [Разрешение](#3-permission)
4. [Опубликуйте приложение (Production) без проверки](#4-publish-the-app-production-without-verification)
5. [Клиент для компьютера](#5-desktop-client)
6. [Вход](#6-sign-in)
7. [Выход](#signing-out)

## 1. Проект Google Cloud только для почты

Откройте [Google Cloud Console](https://console.cloud.google.com/) и выберите **New Project** (Создать проект) в
селекторе проектов. Дайте ему имя, например «mail for me», и держите его выбранным на всех шагах ниже.

Создайте новый проект, даже если у вас уже есть проект для `drive` или `gcal`. Когда вход отзывают, Google снимает все
разрешения, выданные этому проекту, для каждого приложения в нем
([установленные приложения](https://developers.google.com/identity/protocols/oauth2/native-app)): общий проект
разлогинил бы и `drive`, и `gcal`.

## 2. Экран согласия

Откройте **☰ → Google Auth platform → Branding** ([прямая ссылка](https://console.cloud.google.com/auth/branding)) и
выберите **Get Started**. Укажите название приложения («mail for me»), свой адрес как контактный адрес для поддержки и
связи и аудиторию **External** (или **Internal** для аккаунта Workspace, которым пользуетесь только вы). Создайте его.

## 3. Разрешение

Откройте **Google Auth platform → Data Access** ([прямая ссылка](https://console.cloud.google.com/auth/scopes)),
выберите **Add or Remove Scopes** и вручную добавьте `https://mail.google.com/` в поле ручного ввода. Сохраните. Это
единственная область доступа (scope), которую Gmail дает для IMAP и SMTP
([XOAUTH2](https://developers.google.com/workspace/gmail/imap/xoauth2-protocol)). Также `mail` запрашивает `openid` и
`email`, чтобы проверить, что вы вошли под нужным аккаунтом.

Страница Google не говорит, нужно ли включать Gmail API только для IMAP. Если вход проходит, а затем
`session status --check` завершается ошибкой, включите
[Gmail API](https://console.cloud.google.com/apis/library/gmail.googleapis.com) в этом проекте и повторите попытку. `sync`
также читает ваши адреса «send as» через Gmail API. Если API выключен, `sync` сообщает `send_as.unread`, и вашими
считаются только `aliases` и отправители писем из папки «Отправленные».

## 4. Опубликуйте приложение (Production) без проверки

Откройте **Google Auth platform → Audience** ([прямая ссылка](https://console.cloud.google.com/auth/audience)) и
выберите **Publish app**, затем подтвердите. Не отправляйте приложение на проверку.

Пока приложение External находится в статусе **Testing**, Google завершает его входы через 7 дней
([срок действия токена обновления](https://developers.google.com/identity/protocols/oauth2#expiration)), и
синхронизация по расписанию останавливается раз в неделю. Опубликованное приложение сохраняет вход. Google не требует
проверки от личного приложения с числом пользователей менее 100
([исключения](https://support.google.com/cloud/answer/13464323)); при входе оно показывает «Google hasn't verified this
app»: выберите **Advanced**, затем **Go to mail for me (unsafe)**. Это ваше собственное приложение.

Если оставить приложение в статусе Testing, добавьте свой адрес в **Test users** и будьте готовы запускать
`session start` каждую неделю; `mail doctor` предупреждает начиная с шестого дня.

## 5. Клиент для компьютера

Откройте **Google Auth platform → Clients** ([прямая ссылка](https://console.cloud.google.com/auth/clients)), выберите
**Create Client**, **Application type → Desktop app**, имя и **Create**. Выберите **Download JSON** и сохраните файл вне
любого репозитория. Сделайте его доступным для чтения только вам, иначе `mail` его отклонит:

```sh
chmod 600 ~/Downloads/client_secret_*.json
```

Этот файл называет приложение, но не дает доступа к вашей почте. `mail` читает его один раз, при входе, и хранит
идентификатор и секрет приложения вместе с токенами в связке ключей.

## 6. Вход

Новый профиль:

```sh
mail gm session start --address me@gmail.com --client-file ~/Downloads/client_secret_XXXX.json
```

`--client-file` делает так, что новый профиль Gmail входит через OAuth. Если у профиля Gmail сейчас пароль приложения,
сначала переключите его в терминале (агент не может менять `auth`):

```sh
mail gm config set auth oauth
mail gm session start --client-file ~/Downloads/client_secret_XXXX.json
```

Браузер откроет страницу Google. Выберите аккаунт, разрешите доступ, и `mail` проверит адрес и войдет по IMAP, прежде
чем что-либо сохранит. Для профиля, уже переключенного на OAuth, `MAIL_GOOGLE_CLIENT_ID` и
`MAIL_GOOGLE_CLIENT_SECRET` могут заменить `--client-file`; если нет ни того, ни другого, `mail gm session start` входит
через приложение WireCat.

## Выход

`mail gm session end` забывает вход на этом компьютере и сохраняет почту. `--revoke` дополнительно просит Google отозвать
его, что снимает все разрешения всего проекта Google; если проект только для почты, это касается одного `mail`.
