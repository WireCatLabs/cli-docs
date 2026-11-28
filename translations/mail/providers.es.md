---
title: "Preparar el buzón"
---

<!-- Generated from src/providers.ts by pnpm generate. Do not edit. -->

Prepara tu buzón para `mail personal session start`, que pide la contraseña de aplicación o, para Outlook.com y Microsoft 365, abre en el navegador el inicio de sesión de Microsoft. Cada proveedor necesita IMAP activado y, la mayoría, una contraseña de aplicación:
una contraseña creada solo para este programa. Al final tendrás una contraseña de aplicación lista para escribir en el aviso.

`mail personal session start` imprime estos mismos pasos y repite la causa probable cuando el servidor rechaza el
inicio de sesión. Las etiquetas se citan tal como las muestran las pantallas del propio proveedor. Si una pantalla es
distinta, la página de ayuda del proveedor bajo cada sección tiene los pasos actuales.

**En esta página:**

1. [Gmail](#gmail)
2. [Outlook](#outlook)
3. [Microsoft 365](#microsoft-365)
4. [iCloud](#icloud)
5. [Fastmail](#fastmail)
6. [Yandex](#yandex)
7. [Cualquier otro proveedor](#any-other-provider)

## Gmail

1. Cuenta de Google personal: IMAP siempre está activado, no hay nada que cambiar. Google Workspace: lo controla el administrador, y puede faltar la pestaña "Forwarding and POP/IMAP" en Ajustes de Gmail, "See all settings".
2. Activa la verificación en dos pasos de la cuenta de Google.
3. Abre <https://myaccount.google.com/apppasswords> y crea una contraseña de aplicación.
4. Copia la contraseña de 16 letras y úsala en lugar de la contraseña de la cuenta.

- No se ofrecen contraseñas de aplicación si la verificación en dos pasos solo está configurada con llaves de seguridad, en una cuenta de trabajo o de centro educativo, o con la Protección avanzada activada.

O sáltate la contraseña de aplicación: inicia sesión con Google ([Gmail con inicio de sesión de Google](./oauth-google.md)).

Ayuda: <https://support.google.com/mail/answer/7126229>, <https://support.google.com/accounts/answer/185833>

Envío: `smtp.gmail.com` puerto 465, TLS, con la misma contraseña de aplicación. El proveedor guarda el correo enviado en Enviados por sí mismo. Ayuda: <https://knowledge.workspace.google.com/admin/gmail/send-email-from-a-printer-scanner-or-app>, <https://support.google.com/mail/answer/78892>

## Outlook

1. Outlook.com: abre Settings (la rueda dentada), "Mail", "Forwarding and IMAP", activa "Let devices and apps use IMAP" y guarda.
2. Después `mail` abre en el navegador la página de inicio de sesión de Microsoft: inicia sesión y permite el acceso. Outlook.com solo acepta OAuth para IMAP y SMTP, nunca una contraseña de aplicación.

Ayuda: <https://support.microsoft.com/en-us/office/pop-imap-and-smtp-settings-for-outlook-com-d088b986-291d-42b8-9564-9c414e2aa040>, <https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth>

Envío: `smtp-mail.outlook.com` puerto 587, STARTTLS, con el mismo inicio de sesión con OAuth. `mail` guarda una copia en Enviados. Ayuda: <https://support.microsoft.com/en-us/office/pop-imap-and-smtp-settings-for-outlook-com-d088b986-291d-42b8-9564-9c414e2aa040>

## Microsoft 365

1. No hay nada que preparar en el buzón: `mail` abre en el navegador la página de inicio de sesión de Microsoft; inicia sesión con la cuenta de trabajo o de centro educativo y permite el acceso.

- Tu organización puede dejar que solo un administrador permita una aplicación nueva. Si Microsoft dice que un administrador debe aprobarla, pídele que dé el consentimiento o que registre la aplicación propia de la organización y te dé su id.
- Para enviar hace falta "Authenticated SMTP" activado en tu buzón; las organizaciones con valores de seguridad predeterminados, y las creadas después de enero de 2020, lo tienen desactivado hasta que un administrador lo activa. Leer funciona igualmente.
- El servidor IMAP de Microsoft 365 es outlook.office365.com, el mismo que usa Outlook.com.

Ayuda: <https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth>, <https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365>, <https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/authenticated-client-smtp-submission>, <https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent>

Envío: `smtp.office365.com` puerto 587, STARTTLS, con el mismo inicio de sesión con OAuth. `mail` guarda una copia en Enviados. Ayuda: <https://learn.microsoft.com/en-us/exchange/mail-flow-best-practices/how-to-set-up-a-multifunction-device-or-application-to-send-email-using-microsoft-365-or-office-365>

## iCloud

1. Activa la autenticación de dos factores para la cuenta de Apple.
2. Ve a <https://account.apple.com> e inicia sesión.
3. En la sección "Sign In and Security" selecciona "App Specific Passwords".
4. Selecciona "Generate an app specific password" y sigue los pasos en pantalla.
5. Copia la contraseña cuando aparezca.

- El inicio de sesión usa la dirección completa como usuario. Apple dice que lo habitual es usar como usuario el nombre anterior a @icloud.com. Si se rechaza la dirección completa, inicia sesión otra vez con un nombre de perfil nuevo y da como usuario el nombre anterior a @icloud.com.

Ayuda: <https://support.apple.com/en-us/102654>, <https://support.apple.com/en-us/102525>

Envío: `smtp.mail.me.com` puerto 587, STARTTLS, con la misma contraseña de aplicación. `mail` guarda una copia en Enviados. Ayuda: <https://support.apple.com/en-us/102525>

## Fastmail

1. En la interfaz web de Fastmail ve a Settings, "Privacy & Security".
2. En "Connected apps & API tokens" pulsa "Manage app passwords and access".
3. Pulsa "New app password" (si aparece "Verify it's you", escribe tu contraseña y pulsa "Continue").
4. Elige un nombre y mantén el acceso "Mail, Contacts & Calendars", que incluye IMAP.
5. Pulsa "Generate password", cópiala y pulsa "Done".

- Los planes Basic de Fastmail no pueden crear contraseñas de aplicación.

Ayuda: <https://www.fastmail.help/hc/en-us/articles/360058752854-App-passwords>

Envío: `smtp.fastmail.com` puerto 465, TLS, con la misma contraseña de aplicación. `mail` guarda una copia en Enviados. Ayuda: <https://www.fastmail.help/hc/en-us/articles/1500000278342-Server-names-and-ports>

## Yandex

1. Abre <https://mail.yandex.ru/#setup/client> (o el engranaje, «Все настройки», «Почтовые программы»).
2. En «Разрешить доступ к почтовому ящику с помощью почтовых клиентов» activa «С сервера imap.yandex.ru по протоколу IMAP».
3. Comprueba que «Пароли приложений и OAuth токены» está activado y guarda.
4. Abre <https://id.yandex.ru/security>, pestaña «Безопасность», sección «Доступ к вашим данным», «Пароли приложений».
5. En «Создать пароль приложения» elige el tipo «Почта», pon un nombre a la contraseña y pulsa «Далее».
6. Copia la contraseña enseguida: Yandex la muestra una sola vez.

- Una contraseña de aplicación nueva empieza a funcionar de 2 a 3 horas después de crearla (ayuda de Yandex ID).
- Si el inicio de sesión sigue fallando en un dominio empresarial de Yandex 360, pregunta al administrador del dominio si se permiten las contraseñas de aplicación.

Ayuda: <https://yandex.ru/support/yandex-360/customers/mail/ru/mail-clients/others>, <https://yandex.ru/support/id/ru/authorization/app-passwords>

Envío: `smtp.yandex.ru` puerto 465, TLS, con la misma contraseña de aplicación. `mail` guarda una copia en Enviados. Ayuda: <https://yandex.ru/support/mail/mail-clients/others.html>

## Cualquier otro proveedor

Comprueba que IMAP está activado en el buzón y, si el proveedor ofrece contraseñas de aplicación, crea una: una contraseña normal suele rechazarse.

`session start` busca el servidor de un perfil nuevo mediante el registro MX, el ISPDB de Thunderbird y el archivo autoconfig del dominio. Si no encuentra
ninguno, pasa `--host`, `--port` y `--security` tú mismo, y para enviar fija `smtp_host`, `smtp_port` y `smtp_security` con `config set`. Consulta [uso diario](./usage.md). Esas búsquedas envían el dominio de la dirección, nunca la dirección
misma, a tu resolvedor DNS, a `autoconfig.thunderbird.net` y a `autoconfig.<domain>`; `--provider` o `--host` las omite.
