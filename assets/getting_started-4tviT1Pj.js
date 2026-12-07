import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{t}from"./jsx-runtime-By8HlURe.js";var n=e(t()),r={title:`Начало работы`,description:`DLE Уведомления для DataLife Engine: подписки на новости, разделы и авторов, колокольчик, лента, почта и личные сообщения.`,version:`200.2.0`},i=new Date(1796648977e3),a=`

## Описание плагина [#описание-плагина]

**DLE Уведомления** — плагин [DevCraft Admin](/dev/dle/devcraft_admin/getting_started) для **DataLife Engine**. Коротко: человек выбирает, за чем следить (новость, раздел, автор, тег, доп. поле, комментарии к новости или все новые материалы), и получает сообщение, когда что-то случилось — публикация, правка, комментарий, \`@ник\`, оценка, модерация.

На сайте есть **колокольчик**, **стена** и страница \`/notifications/\`. Те же события можно слать **письмом**, **личным сообщением** и (с сателлитом) **Push в браузер**. Тексты — обычные \`.tpl\` в теме. Стили/скрипты — через \`{devcraft}\`; блоки — через \`{include}\` к \`show_notifications.php\`.

С версии **200.2.0** удобнее одна кнопка с окном выбора подписок (\`focus=subscription_button\`) и «прочитать все» без лимита. Push в браузер — отдельный модуль [notifications\\_push](/dev/dle/notifications_push/1.1.0/getting_started) (правки ядра только через его \`install.xml&#x60;). Нужны DLE 20+ и Admin **≥ 200.4.2**.

<Callout type="info" title="Цена">
  * **Цена:** 35 €
  * **Купить:** [DLE Уведомления и подписки](https://devcraft.club/downloads/dle-uvedomleniya-i-podpiski.41/)
  * **Как оплатить:** [Как совершать покупки](/site/how-to-buy)
</Callout>

## Возможности [#возможности]

* простая кнопка \`focus=subscribe\` или окно выбора \`focus=subscription_button\` (несколько подписок сразу);
* типы: новость, раздел, автор, тег, доп. поле, комментарии к новости, все материалы;
* колокольчик, стена, страница \`/notifications/\`, «прочитать все»;
* каналы: сайт, почта, ЛС; Push — через [модуль push](/dev/dle/notifications_push/1.1.0/getting_started);
* шаблоны \`.tpl\`, права групп, функции \`notify*\` для своего кода.

## Что включено сразу [#что-включено-сразу]

После установки, **без сохранения настроек**, действуют значения из схемы модуля. Колокольчик на сайте всё равно появится только после вставки в тему и входа человека с правом группы.

### Способы доставки (уже в коде) [#способы-доставки-уже-в-коде]

| Код     | Где                          | В комплекте ядра | Включён сразу              |
| ------- | ---------------------------- | ---------------- | -------------------------- |
| \`site\`  | колокольчик и стена на сайте | да               | да (запись в ленту всегда) |
| \`email\` | письмо на почту профиля      | да               | **да** (\`send_email\`)      |
| \`pm\`    | личное сообщение DLE         | да               | **нет** (\`send_pm\`)        |
| \`push\`  | окно браузера                | сателлит Push    | после установки сателлита  |

### Подписки и события [#подписки-и-события]

**Включено:** подписки на новость, раздел, автора, тег и на все новые материалы; письма о публикации и о правке новости (режим «любая правка»; при режиме «только доп. поле» — поле новости из настройки \`xf_edit_notify\`); правке новости из закладок; одобрении и отклонении модерации; упоминании \`@ник\`; ответе на комментарий; рейтинге новости и комментария; удалении комментария; подписке на человека. Самообновление колокольчика — **15 секунд**. На стене до **20** записей, в блоке «Новые публикации» — **10**.

**Выключено:** подписка на доп. поле; рассылка любого комментария всем подписчикам новости; автоподписка при комментарии или голосе; мягкое удаление записей ленты; личные сообщения как канал.

Доп. поля профиля для «не слать почту / не слать событие» по умолчанию пустые: личных выключателей нет, пока вы их не укажете. Отдельной галочки «Уведомить подписчиков» в форме новости **нет** — для ручного режима заведите доп. поле новости (удобно «Да/Нет») и выберите его в настройках. Права групп задаются отдельно: [права групп](/dev/dle/notifications/guides/permissions).

## Для кого [#для-кого]

### Владельцы сайта и модераторы [#владельцы-сайта-и-модераторы]

Ставите Admin, затем Уведомления, сохраняете типы подписок и каналы, вставляете \`{include}\` в тему. Дальше люди сами подписываются; вы смотрите права групп.

### Разработчики темы [#разработчики-темы]

Копируете \`templates/Default/devcraft/notifications/\` в свой скин, правите кнопки и колокольчик, не ломая имена полей и классы вроде \`dc-notify-subscribe\`. См. [Куда вставить в тему](/dev/dle/notifications/guides/template_includes).

## Требования [#требования]

| Что             | Минимум       |
| --------------- | ------------- |
| DataLife Engine | **20.0+**     |
| PHP             | **8.3+**      |
| DevCraft Admin  | **≥ 200.4.2** |

Полный список шагов: [Установка](/dev/dle/notifications/install).

## Дерево структуры [#дерево-структуры]

Корень сайта после установки. В скобках — зачем папка.

<Files>
  <Folder name="корень сайта DLE">
    <Folder name="devcraft">
      <Folder name="src/modules/Notifications">
        <File name="manifest.php — меню, запросы, meta" />

        <File name="settings.schema.php — форма настроек" />

        <File name="permissions.defs.php — права групп" />

        <File name="changelog.data.php — история в панели" />

        <File name="NotificationsIdentity.php — MODULE/CODE" />

        <Folder name="Controller — show_notifications.php, страница списка" />

        <Folder name="Public — стили и скрипты сайта" />

        <Folder name="Site — include.php (функции notify*)" />

        <Folder name="Pages — главная, конструктор, настройки, права" />

        <Folder name="Ajax — публичные list, subscribe, mark_read…" />

        <Folder name="Services / Models / Repositories" />

        <Folder name="templates — экраны админки (Twig)" />
      </Folder>

      <Folder name="config — notifications.json после сохранения" />

      <Folder name="locales — dle_notifications.xliff" />
    </Folder>

    <Folder name="engine/inc">
      <File name="notifications.php — вход админки" />
    </Folder>

    <Folder name="templates/{skin}/devcraft/notifications">
      <File name="badge.tpl / wall.tpl / subscribe/*.tpl" />

      <File name="scenarios / wrappers — тексты событий и писем" />
    </Folder>
  </Folder>
</Files>

Кратко:

* **\`devcraft/src/modules/Notifications/\`** — админка, логика и вставки на сайт.
* **\`Controller/show_notifications.php\`** — \`{include}\` в теме (\`focus=badge|wall|subscribe|…\`).
* **\`Public/\`** — стили и скрипты сайта через \`siteAssets\` (в теме нужен тег \`{devcraft}\`).
* **\`templates/…/notifications/\`** — разметка колокольчика, стены и кнопок.

## Быстрый старт [#быстрый-старт]

<Steps>
  <Step>
    ### Поставьте Admin и Уведомления [#поставьте-admin-и-уведомления]

    Сначала [DevCraft Admin](/dev/dle/devcraft_admin/install), затем ZIP через менеджер плагинов. В \`devcraft/\` выполните \`composer dump-autoload\`. Подробности: [Установка](/dev/dle/notifications/install).
  </Step>

  <Step>
    ### Настройки [#настройки]

    Откройте \`?mod=notifications\`, включите типы подписок и каналы (сайт, почта, личные сообщения). Права групп — отдельная страница модуля.
  </Step>

  <Step>
    ### Тема [#тема]

    В шапке — \`{devcraft}\` и колокольчик (\`focus=badge\`). На полной новости — либо простая кнопка, либо окно выбора подписок. См. [Куда вставить в тему](/dev/dle/notifications/guides/template_includes).
  </Step>

  <Step>
    ### Проверка [#проверка]

    Войдите как пользователь с правом подписки, нажмите кнопку на новости, откройте колокольчик. Страница списка: [Страница уведомлений](/dev/dle/notifications/guides/notifications_page).
  </Step>
</Steps>

## Руководства и разделы [#руководства-и-разделы]

| Страница                                                            | О чём                                         |
| ------------------------------------------------------------------- | --------------------------------------------- |
| [Установка](/dev/dle/notifications/install)                         | ZIP, Composer, таблицы, копия шаблонов        |
| [Колокольчик и стена](/dev/dle/notifications/guides/subscribe_wall) | \`focus\` в теме                                |
| [Куда вставить](/dev/dle/notifications/guides/template_includes)    | новость, раздел, тег, автор                   |
| [Типы подписок](/dev/dle/notifications/guides/subscription_types)   | что срабатывает при новой записи и при правке |
| [Справочник](/dev/dle/notifications/reference)                      | \`notify*\` и \`show_notifications.php\`          |
| [История изменений](/dev/dle/notifications/changelog)               | 200.2.0                                       |

<Cards>
  <Card title="Установка" href="/dev/dle/notifications/install">
    Admin, ZIP, dump-autoload, таблицы
  </Card>

  <Card title="Тема" href="/dev/dle/notifications/guides/subscribe_wall">
    Колокольчик, стена, кнопка
  </Card>

  <Card title="Шаблоны" href="/dev/dle/notifications/templates">
    Файлы .tpl, теги и классы
  </Card>

  <Card title="Типы подписок" href="/dev/dle/notifications/guides/subscription_types">
    Новость, раздел, автор, все
  </Card>

  <Card title="Своё событие" href="/dev/dle/notifications/guides/custom_event">
    notifySend из хака
  </Card>

  <Card title="Справочник" href="/dev/dle/notifications/reference">
    PHP и вставка на сайт
  </Card>

  <Card title="История изменений" href="/dev/dle/notifications/changelog">
    Что вошло в 200.2.0
  </Card>
</Cards>

## Дальше [#дальше]

1. [Установить](/dev/dle/notifications/install) плагин.
2. Пройти [быстрый старт](#быстрый-старт).
3. Настроить [права групп](/dev/dle/notifications/guides/permissions) и [шаблоны темы](/dev/dle/notifications/templates).
`,o={contents:[{heading:`описание-плагина`,content:"**DLE Уведомления** — плагин DevCraft Admin для **DataLife Engine**. Коротко: человек выбирает, за чем следить (новость, раздел, автор, тег, доп. поле, комментарии к новости или все новые материалы), и получает сообщение, когда что-то случилось — публикация, правка, комментарий, `@ник`, оценка, модерация."},{heading:`описание-плагина`,content:"На сайте есть **колокольчик**, **стена** и страница `/notifications/`. Те же события можно слать **письмом**, **личным сообщением** и (с сателлитом) **Push в браузер**. Тексты — обычные `.tpl` в теме. Стили/скрипты — через `{devcraft}`; блоки — через `{include}` к `show_notifications.php`."},{heading:`описание-плагина`,content:"С версии **200.2.0** удобнее одна кнопка с окном выбора подписок (`focus=subscription_button`) и «прочитать все» без лимита. Push в браузер — отдельный модуль notifications\\_push (правки ядра только через его `install.xml&#x60;). Нужны DLE 20+ и Admin **≥ 200.4.2**."},{heading:`описание-плагина`,content:`**Цена:** 35 €`},{heading:`описание-плагина`,content:`**Купить:** DLE Уведомления и подписки`},{heading:`описание-плагина`,content:`**Как оплатить:** Как совершать покупки`},{heading:`возможности`,content:"простая кнопка `focus=subscribe` или окно выбора `focus=subscription_button` (несколько подписок сразу);"},{heading:`возможности`,content:`типы: новость, раздел, автор, тег, доп. поле, комментарии к новости, все материалы;`},{heading:`возможности`,content:"колокольчик, стена, страница `/notifications/`, «прочитать все»;"},{heading:`возможности`,content:`каналы: сайт, почта, ЛС; Push — через модуль push;`},{heading:`возможности`,content:"шаблоны `.tpl`, права групп, функции `notify*` для своего кода."},{heading:`что-включено-сразу`,content:`После установки, **без сохранения настроек**, действуют значения из схемы модуля. Колокольчик на сайте всё равно появится только после вставки в тему и входа человека с правом группы.`},{heading:`способы-доставки-уже-в-коде`,content:`Код`},{heading:`способы-доставки-уже-в-коде`,content:`Где`},{heading:`способы-доставки-уже-в-коде`,content:`В комплекте ядра`},{heading:`способы-доставки-уже-в-коде`,content:`Включён сразу`},{heading:`способы-доставки-уже-в-коде`,content:"`site`"},{heading:`способы-доставки-уже-в-коде`,content:`колокольчик и стена на сайте`},{heading:`способы-доставки-уже-в-коде`,content:`да`},{heading:`способы-доставки-уже-в-коде`,content:`да (запись в ленту всегда)`},{heading:`способы-доставки-уже-в-коде`,content:"`email`"},{heading:`способы-доставки-уже-в-коде`,content:`письмо на почту профиля`},{heading:`способы-доставки-уже-в-коде`,content:`да`},{heading:`способы-доставки-уже-в-коде`,content:"**да** (`send_email`)"},{heading:`способы-доставки-уже-в-коде`,content:"`pm`"},{heading:`способы-доставки-уже-в-коде`,content:`личное сообщение DLE`},{heading:`способы-доставки-уже-в-коде`,content:`да`},{heading:`способы-доставки-уже-в-коде`,content:"**нет** (`send_pm`)"},{heading:`способы-доставки-уже-в-коде`,content:"`push`"},{heading:`способы-доставки-уже-в-коде`,content:`окно браузера`},{heading:`способы-доставки-уже-в-коде`,content:`сателлит Push`},{heading:`способы-доставки-уже-в-коде`,content:`после установки сателлита`},{heading:`подписки-и-события`,content:"**Включено:** подписки на новость, раздел, автора, тег и на все новые материалы; письма о публикации и о правке новости (режим «любая правка»; при режиме «только доп. поле» — поле новости из настройки `xf_edit_notify`); правке новости из закладок; одобрении и отклонении модерации; упоминании `@ник`; ответе на комментарий; рейтинге новости и комментария; удалении комментария; подписке на человека. Самообновление колокольчика — **15 секунд**. На стене до **20** записей, в блоке «Новые публикации» — **10**."},{heading:`подписки-и-события`,content:`**Выключено:** подписка на доп. поле; рассылка любого комментария всем подписчикам новости; автоподписка при комментарии или голосе; мягкое удаление записей ленты; личные сообщения как канал.`},{heading:`подписки-и-события`,content:`Доп. поля профиля для «не слать почту / не слать событие» по умолчанию пустые: личных выключателей нет, пока вы их не укажете. Отдельной галочки «Уведомить подписчиков» в форме новости **нет** — для ручного режима заведите доп. поле новости (удобно «Да/Нет») и выберите его в настройках. Права групп задаются отдельно: права групп.`},{heading:`владельцы-сайта-и-модераторы`,content:"Ставите Admin, затем Уведомления, сохраняете типы подписок и каналы, вставляете `{include}` в тему. Дальше люди сами подписываются; вы смотрите права групп."},{heading:`разработчики-темы`,content:"Копируете `templates/Default/devcraft/notifications/` в свой скин, правите кнопки и колокольчик, не ломая имена полей и классы вроде `dc-notify-subscribe`. См. Куда вставить в тему."},{heading:`требования`,content:`Что`},{heading:`требования`,content:`Минимум`},{heading:`требования`,content:`DataLife Engine`},{heading:`требования`,content:`**20.0+**`},{heading:`требования`,content:`PHP`},{heading:`требования`,content:`**8.3+**`},{heading:`требования`,content:`DevCraft Admin`},{heading:`требования`,content:`**≥ 200.4.2**`},{heading:`требования`,content:`Полный список шагов: Установка.`},{heading:`дерево-структуры`,content:`Корень сайта после установки. В скобках — зачем папка.`},{heading:`дерево-структуры`,content:`<File name="manifest.php — меню, запросы, meta" />`},{heading:`дерево-структуры`,content:`<File name="settings.schema.php — форма настроек" />`},{heading:`дерево-структуры`,content:`<File name="permissions.defs.php — права групп" />`},{heading:`дерево-структуры`,content:`<File name="changelog.data.php — история в панели" />`},{heading:`дерево-структуры`,content:`<File name="NotificationsIdentity.php — MODULE/CODE" />`},{heading:`дерево-структуры`,content:`<File name="notifications.php — вход админки" />`},{heading:`дерево-структуры`,content:`<File name="badge.tpl / wall.tpl / subscribe/*.tpl" />`},{heading:`дерево-структуры`,content:`<File name="scenarios / wrappers — тексты событий и писем" />`},{heading:`дерево-структуры`,content:`Кратко:`},{heading:`дерево-структуры`,content:"**`devcraft/src/modules/Notifications/`** — админка, логика и вставки на сайт."},{heading:`дерево-структуры`,content:"**`Controller/show_notifications.php`** — `{include}` в теме (`focus=badge|wall|subscribe|…`)."},{heading:`дерево-структуры`,content:"**`Public/`** — стили и скрипты сайта через `siteAssets` (в теме нужен тег `{devcraft}`)."},{heading:`дерево-структуры`,content:"**`templates/…/notifications/`** — разметка колокольчика, стены и кнопок."},{heading:`поставьте-admin-и-уведомления`,content:"Сначала DevCraft Admin, затем ZIP через менеджер плагинов. В `devcraft/` выполните `composer dump-autoload`. Подробности: Установка."},{heading:`настройки`,content:"Откройте `?mod=notifications`, включите типы подписок и каналы (сайт, почта, личные сообщения). Права групп — отдельная страница модуля."},{heading:`тема`,content:"В шапке — `{devcraft}` и колокольчик (`focus=badge`). На полной новости — либо простая кнопка, либо окно выбора подписок. См. Куда вставить в тему."},{heading:`проверка`,content:`Войдите как пользователь с правом подписки, нажмите кнопку на новости, откройте колокольчик. Страница списка: Страница уведомлений.`},{heading:`руководства-и-разделы`,content:`Страница`},{heading:`руководства-и-разделы`,content:`О чём`},{heading:`руководства-и-разделы`,content:`Установка`},{heading:`руководства-и-разделы`,content:`ZIP, Composer, таблицы, копия шаблонов`},{heading:`руководства-и-разделы`,content:`Колокольчик и стена`},{heading:`руководства-и-разделы`,content:"`focus` в теме"},{heading:`руководства-и-разделы`,content:`Куда вставить`},{heading:`руководства-и-разделы`,content:`новость, раздел, тег, автор`},{heading:`руководства-и-разделы`,content:`Типы подписок`},{heading:`руководства-и-разделы`,content:`что срабатывает при новой записи и при правке`},{heading:`руководства-и-разделы`,content:`Справочник`},{heading:`руководства-и-разделы`,content:"`notify*` и `show_notifications.php`"},{heading:`руководства-и-разделы`,content:`История изменений`},{heading:`руководства-и-разделы`,content:`200.2.0`},{heading:`руководства-и-разделы`,content:`Admin, ZIP, dump-autoload, таблицы`},{heading:`руководства-и-разделы`,content:`Колокольчик, стена, кнопка`},{heading:`руководства-и-разделы`,content:`Файлы .tpl, теги и классы`},{heading:`руководства-и-разделы`,content:`Новость, раздел, автор, все`},{heading:`руководства-и-разделы`,content:`notifySend из хака`},{heading:`руководства-и-разделы`,content:`PHP и вставка на сайт`},{heading:`руководства-и-разделы`,content:`Что вошло в 200.2.0`},{heading:`дальше`,content:`Установить плагин.`},{heading:`дальше`,content:`Пройти быстрый старт.`},{heading:`дальше`,content:`Настроить права групп и шаблоны темы.`}],headings:[{id:`описание-плагина`,content:`Описание плагина`},{id:`возможности`,content:`Возможности`},{id:`что-включено-сразу`,content:`Что включено сразу`},{id:`способы-доставки-уже-в-коде`,content:`Способы доставки (уже в коде)`},{id:`подписки-и-события`,content:`Подписки и события`},{id:`для-кого`,content:`Для кого`},{id:`владельцы-сайта-и-модераторы`,content:`Владельцы сайта и модераторы`},{id:`разработчики-темы`,content:`Разработчики темы`},{id:`требования`,content:`Требования`},{id:`дерево-структуры`,content:`Дерево структуры`},{id:`быстрый-старт`,content:`Быстрый старт`},{id:`поставьте-admin-и-уведомления`,content:`Поставьте Admin и Уведомления`},{id:`настройки`,content:`Настройки`},{id:`тема`,content:`Тема`},{id:`проверка`,content:`Проверка`},{id:`руководства-и-разделы`,content:`Руководства и разделы`},{id:`дальше`,content:`Дальше`}]},s=[{depth:2,url:`#описание-плагина`,title:(0,n.jsx)(n.Fragment,{children:`Описание плагина`})},{depth:2,url:`#возможности`,title:(0,n.jsx)(n.Fragment,{children:`Возможности`})},{depth:2,url:`#что-включено-сразу`,title:(0,n.jsx)(n.Fragment,{children:`Что включено сразу`})},{depth:3,url:`#способы-доставки-уже-в-коде`,title:(0,n.jsx)(n.Fragment,{children:`Способы доставки (уже в коде)`})},{depth:3,url:`#подписки-и-события`,title:(0,n.jsx)(n.Fragment,{children:`Подписки и события`})},{depth:2,url:`#для-кого`,title:(0,n.jsx)(n.Fragment,{children:`Для кого`})},{depth:3,url:`#владельцы-сайта-и-модераторы`,title:(0,n.jsx)(n.Fragment,{children:`Владельцы сайта и модераторы`})},{depth:3,url:`#разработчики-темы`,title:(0,n.jsx)(n.Fragment,{children:`Разработчики темы`})},{depth:2,url:`#требования`,title:(0,n.jsx)(n.Fragment,{children:`Требования`})},{depth:2,url:`#дерево-структуры`,title:(0,n.jsx)(n.Fragment,{children:`Дерево структуры`})},{depth:2,url:`#быстрый-старт`,title:(0,n.jsx)(n.Fragment,{children:`Быстрый старт`})},{depth:3,url:`#поставьте-admin-и-уведомления`,title:(0,n.jsx)(n.Fragment,{children:`Поставьте Admin и Уведомления`})},{depth:3,url:`#настройки`,title:(0,n.jsx)(n.Fragment,{children:`Настройки`})},{depth:3,url:`#тема`,title:(0,n.jsx)(n.Fragment,{children:`Тема`})},{depth:3,url:`#проверка`,title:(0,n.jsx)(n.Fragment,{children:`Проверка`})},{depth:2,url:`#руководства-и-разделы`,title:(0,n.jsx)(n.Fragment,{children:`Руководства и разделы`})},{depth:2,url:`#дальше`,title:(0,n.jsx)(n.Fragment,{children:`Дальше`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,Card:i,Cards:a,File:o,Files:s,Folder:c,Step:l,Steps:d}=t;return r||u(`Callout`,!0),i||u(`Card`,!0),a||u(`Cards`,!0),o||u(`File`,!0),s||u(`Files`,!0),c||u(`Folder`,!0),l||u(`Step`,!0),d||u(`Steps`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(t.h2,{id:`описание-плагина`,children:`Описание плагина`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`DLE Уведомления`}),` — плагин `,(0,n.jsx)(t.a,{href:`/dev/dle/devcraft_admin/getting_started`,children:`DevCraft Admin`}),` для `,(0,n.jsx)(t.strong,{children:`DataLife Engine`}),`. Коротко: человек выбирает, за чем следить (новость, раздел, автор, тег, доп. поле, комментарии к новости или все новые материалы), и получает сообщение, когда что-то случилось — публикация, правка, комментарий, `,(0,n.jsx)(t.code,{children:`@ник`}),`, оценка, модерация.`]}),`
`,(0,n.jsxs)(t.p,{children:[`На сайте есть `,(0,n.jsx)(t.strong,{children:`колокольчик`}),`, `,(0,n.jsx)(t.strong,{children:`стена`}),` и страница `,(0,n.jsx)(t.code,{children:`/notifications/`}),`. Те же события можно слать `,(0,n.jsx)(t.strong,{children:`письмом`}),`, `,(0,n.jsx)(t.strong,{children:`личным сообщением`}),` и (с сателлитом) `,(0,n.jsx)(t.strong,{children:`Push в браузер`}),`. Тексты — обычные `,(0,n.jsx)(t.code,{children:`.tpl`}),` в теме. Стили/скрипты — через `,(0,n.jsx)(t.code,{children:`{devcraft}`}),`; блоки — через `,(0,n.jsx)(t.code,{children:`{include}`}),` к `,(0,n.jsx)(t.code,{children:`show_notifications.php`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`С версии `,(0,n.jsx)(t.strong,{children:`200.2.0`}),` удобнее одна кнопка с окном выбора подписок (`,(0,n.jsx)(t.code,{children:`focus=subscription_button`}),`) и «прочитать все» без лимита. Push в браузер — отдельный модуль `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications_push/1.1.0/getting_started`,children:`notifications_push`}),` (правки ядра только через его `,(0,n.jsx)(t.code,{children:`install.xml`}),`). Нужны DLE 20+ и Admin `,(0,n.jsx)(t.strong,{children:`≥ 200.4.2`}),`.`]}),`
`,(0,n.jsx)(r,{type:`info`,title:`Цена`,children:(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Цена:`}),` 35 €`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Купить:`}),` `,(0,n.jsx)(t.a,{href:`https://devcraft.club/downloads/dle-uvedomleniya-i-podpiski.41/`,children:`DLE Уведомления и подписки`})]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Как оплатить:`}),` `,(0,n.jsx)(t.a,{href:`/site/how-to-buy`,children:`Как совершать покупки`})]}),`
`]})}),`
`,(0,n.jsx)(t.h2,{id:`возможности`,children:`Возможности`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`простая кнопка `,(0,n.jsx)(t.code,{children:`focus=subscribe`}),` или окно выбора `,(0,n.jsx)(t.code,{children:`focus=subscription_button`}),` (несколько подписок сразу);`]}),`
`,(0,n.jsx)(t.li,{children:`типы: новость, раздел, автор, тег, доп. поле, комментарии к новости, все материалы;`}),`
`,(0,n.jsxs)(t.li,{children:[`колокольчик, стена, страница `,(0,n.jsx)(t.code,{children:`/notifications/`}),`, «прочитать все»;`]}),`
`,(0,n.jsxs)(t.li,{children:[`каналы: сайт, почта, ЛС; Push — через `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications_push/1.1.0/getting_started`,children:`модуль push`}),`;`]}),`
`,(0,n.jsxs)(t.li,{children:[`шаблоны `,(0,n.jsx)(t.code,{children:`.tpl`}),`, права групп, функции `,(0,n.jsx)(t.code,{children:`notify*`}),` для своего кода.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`что-включено-сразу`,children:`Что включено сразу`}),`
`,(0,n.jsxs)(t.p,{children:[`После установки, `,(0,n.jsx)(t.strong,{children:`без сохранения настроек`}),`, действуют значения из схемы модуля. Колокольчик на сайте всё равно появится только после вставки в тему и входа человека с правом группы.`]}),`
`,(0,n.jsx)(t.h3,{id:`способы-доставки-уже-в-коде`,children:`Способы доставки (уже в коде)`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Код`}),(0,n.jsx)(t.th,{children:`Где`}),(0,n.jsx)(t.th,{children:`В комплекте ядра`}),(0,n.jsx)(t.th,{children:`Включён сразу`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`site`})}),(0,n.jsx)(t.td,{children:`колокольчик и стена на сайте`}),(0,n.jsx)(t.td,{children:`да`}),(0,n.jsx)(t.td,{children:`да (запись в ленту всегда)`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`email`})}),(0,n.jsx)(t.td,{children:`письмо на почту профиля`}),(0,n.jsx)(t.td,{children:`да`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`да`}),` (`,(0,n.jsx)(t.code,{children:`send_email`}),`)`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`pm`})}),(0,n.jsx)(t.td,{children:`личное сообщение DLE`}),(0,n.jsx)(t.td,{children:`да`}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.strong,{children:`нет`}),` (`,(0,n.jsx)(t.code,{children:`send_pm`}),`)`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.code,{children:`push`})}),(0,n.jsx)(t.td,{children:`окно браузера`}),(0,n.jsx)(t.td,{children:`сателлит Push`}),(0,n.jsx)(t.td,{children:`после установки сателлита`})]})]})]}),`
`,(0,n.jsx)(t.h3,{id:`подписки-и-события`,children:`Подписки и события`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Включено:`}),` подписки на новость, раздел, автора, тег и на все новые материалы; письма о публикации и о правке новости (режим «любая правка»; при режиме «только доп. поле» — поле новости из настройки `,(0,n.jsx)(t.code,{children:`xf_edit_notify`}),`); правке новости из закладок; одобрении и отклонении модерации; упоминании `,(0,n.jsx)(t.code,{children:`@ник`}),`; ответе на комментарий; рейтинге новости и комментария; удалении комментария; подписке на человека. Самообновление колокольчика — `,(0,n.jsx)(t.strong,{children:`15 секунд`}),`. На стене до `,(0,n.jsx)(t.strong,{children:`20`}),` записей, в блоке «Новые публикации» — `,(0,n.jsx)(t.strong,{children:`10`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Выключено:`}),` подписка на доп. поле; рассылка любого комментария всем подписчикам новости; автоподписка при комментарии или голосе; мягкое удаление записей ленты; личные сообщения как канал.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Доп. поля профиля для «не слать почту / не слать событие» по умолчанию пустые: личных выключателей нет, пока вы их не укажете. Отдельной галочки «Уведомить подписчиков» в форме новости `,(0,n.jsx)(t.strong,{children:`нет`}),` — для ручного режима заведите доп. поле новости (удобно «Да/Нет») и выберите его в настройках. Права групп задаются отдельно: `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications/guides/permissions`,children:`права групп`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`для-кого`,children:`Для кого`}),`
`,(0,n.jsx)(t.h3,{id:`владельцы-сайта-и-модераторы`,children:`Владельцы сайта и модераторы`}),`
`,(0,n.jsxs)(t.p,{children:[`Ставите Admin, затем Уведомления, сохраняете типы подписок и каналы, вставляете `,(0,n.jsx)(t.code,{children:`{include}`}),` в тему. Дальше люди сами подписываются; вы смотрите права групп.`]}),`
`,(0,n.jsx)(t.h3,{id:`разработчики-темы`,children:`Разработчики темы`}),`
`,(0,n.jsxs)(t.p,{children:[`Копируете `,(0,n.jsx)(t.code,{children:`templates/Default/devcraft/notifications/`}),` в свой скин, правите кнопки и колокольчик, не ломая имена полей и классы вроде `,(0,n.jsx)(t.code,{children:`dc-notify-subscribe`}),`. См. `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications/guides/template_includes`,children:`Куда вставить в тему`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`требования`,children:`Требования`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Что`}),(0,n.jsx)(t.th,{children:`Минимум`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`DataLife Engine`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`20.0+`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`PHP`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`8.3+`})})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:`DevCraft Admin`}),(0,n.jsx)(t.td,{children:(0,n.jsx)(t.strong,{children:`≥ 200.4.2`})})]})]})]}),`
`,(0,n.jsxs)(t.p,{children:[`Полный список шагов: `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications/install`,children:`Установка`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`дерево-структуры`,children:`Дерево структуры`}),`
`,(0,n.jsx)(t.p,{children:`Корень сайта после установки. В скобках — зачем папка.`}),`
`,(0,n.jsx)(s,{children:(0,n.jsxs)(c,{name:`корень сайта DLE`,defaultOpen:!0,children:[(0,n.jsxs)(c,{name:`devcraft`,defaultOpen:!0,children:[(0,n.jsxs)(c,{name:`src/modules/Notifications`,defaultOpen:!0,children:[(0,n.jsx)(o,{name:`manifest.php — меню, запросы, meta`}),(0,n.jsx)(o,{name:`settings.schema.php — форма настроек`}),(0,n.jsx)(o,{name:`permissions.defs.php — права групп`}),(0,n.jsx)(o,{name:`changelog.data.php — история в панели`}),(0,n.jsx)(o,{name:`NotificationsIdentity.php — MODULE/CODE`}),(0,n.jsx)(c,{name:`Controller — show_notifications.php, страница списка`}),(0,n.jsx)(c,{name:`Public — стили и скрипты сайта`}),(0,n.jsx)(c,{name:`Site — include.php (функции notify*)`}),(0,n.jsx)(c,{name:`Pages — главная, конструктор, настройки, права`}),(0,n.jsx)(c,{name:`Ajax — публичные list, subscribe, mark_read…`}),(0,n.jsx)(c,{name:`Services / Models / Repositories`}),(0,n.jsx)(c,{name:`templates — экраны админки (Twig)`})]}),(0,n.jsx)(c,{name:`config — notifications.json после сохранения`}),(0,n.jsx)(c,{name:`locales — dle_notifications.xliff`})]}),(0,n.jsx)(c,{name:`engine/inc`,children:(0,n.jsx)(o,{name:`notifications.php — вход админки`})}),(0,n.jsxs)(c,{name:`templates/{skin}/devcraft/notifications`,defaultOpen:!0,children:[(0,n.jsx)(o,{name:`badge.tpl / wall.tpl / subscribe/*.tpl`}),(0,n.jsx)(o,{name:`scenarios / wrappers — тексты событий и писем`})]})]})}),`
`,(0,n.jsx)(t.p,{children:`Кратко:`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`devcraft/src/modules/Notifications/`})}),` — админка, логика и вставки на сайт.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`Controller/show_notifications.php`})}),` — `,(0,n.jsx)(t.code,{children:`{include}`}),` в теме (`,(0,n.jsx)(t.code,{children:`focus=badge|wall|subscribe|…`}),`).`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`Public/`})}),` — стили и скрипты сайта через `,(0,n.jsx)(t.code,{children:`siteAssets`}),` (в теме нужен тег `,(0,n.jsx)(t.code,{children:`{devcraft}`}),`).`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`templates/…/notifications/`})}),` — разметка колокольчика, стены и кнопок.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,(0,n.jsxs)(d,{children:[(0,n.jsxs)(l,{children:[(0,n.jsx)(t.h3,{id:`поставьте-admin-и-уведомления`,children:`Поставьте Admin и Уведомления`}),(0,n.jsxs)(t.p,{children:[`Сначала `,(0,n.jsx)(t.a,{href:`/dev/dle/devcraft_admin/install`,children:`DevCraft Admin`}),`, затем ZIP через менеджер плагинов. В `,(0,n.jsx)(t.code,{children:`devcraft/`}),` выполните `,(0,n.jsx)(t.code,{children:`composer dump-autoload`}),`. Подробности: `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications/install`,children:`Установка`}),`.`]})]}),(0,n.jsxs)(l,{children:[(0,n.jsx)(t.h3,{id:`настройки`,children:`Настройки`}),(0,n.jsxs)(t.p,{children:[`Откройте `,(0,n.jsx)(t.code,{children:`?mod=notifications`}),`, включите типы подписок и каналы (сайт, почта, личные сообщения). Права групп — отдельная страница модуля.`]})]}),(0,n.jsxs)(l,{children:[(0,n.jsx)(t.h3,{id:`тема`,children:`Тема`}),(0,n.jsxs)(t.p,{children:[`В шапке — `,(0,n.jsx)(t.code,{children:`{devcraft}`}),` и колокольчик (`,(0,n.jsx)(t.code,{children:`focus=badge`}),`). На полной новости — либо простая кнопка, либо окно выбора подписок. См. `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications/guides/template_includes`,children:`Куда вставить в тему`}),`.`]})]}),(0,n.jsxs)(l,{children:[(0,n.jsx)(t.h3,{id:`проверка`,children:`Проверка`}),(0,n.jsxs)(t.p,{children:[`Войдите как пользователь с правом подписки, нажмите кнопку на новости, откройте колокольчик. Страница списка: `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications/guides/notifications_page`,children:`Страница уведомлений`}),`.`]})]})]}),`
`,(0,n.jsx)(t.h2,{id:`руководства-и-разделы`,children:`Руководства и разделы`}),`
`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{children:`Страница`}),(0,n.jsx)(t.th,{children:`О чём`})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/dev/dle/notifications/install`,children:`Установка`})}),(0,n.jsx)(t.td,{children:`ZIP, Composer, таблицы, копия шаблонов`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/dev/dle/notifications/guides/subscribe_wall`,children:`Колокольчик и стена`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`focus`}),` в теме`]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/dev/dle/notifications/guides/template_includes`,children:`Куда вставить`})}),(0,n.jsx)(t.td,{children:`новость, раздел, тег, автор`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/dev/dle/notifications/guides/subscription_types`,children:`Типы подписок`})}),(0,n.jsx)(t.td,{children:`что срабатывает при новой записи и при правке`})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/dev/dle/notifications/reference`,children:`Справочник`})}),(0,n.jsxs)(t.td,{children:[(0,n.jsx)(t.code,{children:`notify*`}),` и `,(0,n.jsx)(t.code,{children:`show_notifications.php`})]})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{children:(0,n.jsx)(t.a,{href:`/dev/dle/notifications/changelog`,children:`История изменений`})}),(0,n.jsx)(t.td,{children:`200.2.0`})]})]})]}),`
`,(0,n.jsxs)(a,{children:[(0,n.jsx)(i,{title:`Установка`,href:`/dev/dle/notifications/install`,children:(0,n.jsx)(t.p,{children:`Admin, ZIP, dump-autoload, таблицы`})}),(0,n.jsx)(i,{title:`Тема`,href:`/dev/dle/notifications/guides/subscribe_wall`,children:(0,n.jsx)(t.p,{children:`Колокольчик, стена, кнопка`})}),(0,n.jsx)(i,{title:`Шаблоны`,href:`/dev/dle/notifications/templates`,children:(0,n.jsx)(t.p,{children:`Файлы .tpl, теги и классы`})}),(0,n.jsx)(i,{title:`Типы подписок`,href:`/dev/dle/notifications/guides/subscription_types`,children:(0,n.jsx)(t.p,{children:`Новость, раздел, автор, все`})}),(0,n.jsx)(i,{title:`Своё событие`,href:`/dev/dle/notifications/guides/custom_event`,children:(0,n.jsx)(t.p,{children:`notifySend из хака`})}),(0,n.jsx)(i,{title:`Справочник`,href:`/dev/dle/notifications/reference`,children:(0,n.jsx)(t.p,{children:`PHP и вставка на сайт`})}),(0,n.jsx)(i,{title:`История изменений`,href:`/dev/dle/notifications/changelog`,children:(0,n.jsx)(t.p,{children:`Что вошло в 200.2.0`})})]}),`
`,(0,n.jsx)(t.h2,{id:`дальше`,children:`Дальше`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.a,{href:`/dev/dle/notifications/install`,children:`Установить`}),` плагин.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Пройти `,(0,n.jsx)(t.a,{href:`#%D0%B1%D1%8B%D1%81%D1%82%D1%80%D1%8B%D0%B9-%D1%81%D1%82%D0%B0%D1%80%D1%82`,children:`быстрый старт`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Настроить `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications/guides/permissions`,children:`права групп`}),` и `,(0,n.jsx)(t.a,{href:`/dev/dle/notifications/templates`,children:`шаблоны темы`}),`.`]}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(c,{...e})}):c(e)}function u(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{a as _markdown,l as default,r as frontmatter,i as lastModified,o as structuredData,s as toc};