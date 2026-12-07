import{r as e}from"./rolldown-runtime-QTnfLwEv.js";import{t}from"./jsx-runtime-By8HlURe.js";var n=e(t()),r={title:`Установка`,description:`Установка и обновление плагина DevCraft Admin 210.4.3 для DLE 21.`,version:`210.4.3`},i=new Date(1796648977e3),a=`

**Ссылка:** [скачать DevCraft Admin](https://devcraft.club/downloads/maharder-assets.4/)

Ставите на **DLE 21*&#x2A; — нужна линейка плагина &#x2A;*\`210.*\`** (актуально **210.4.3*&#x2A;). Для сайтов на DLE 20 берите пакеты ветки &#x2A;*\`200.*\`**. Подробнее: [версионирование](/dev/dle/devcraft_admin/reference/back-end/versioning).

## Требования [#требования]

* **Версия PHP**: 8.3
* **Расширения PHP**: \`simplexml\`, \`libxml\`, \`intl\`, \`fileinfo\`, \`pdo_mysql\`, \`curl\`, \`mbstring\`, \`openssl\`
* **Функции PHP** — не должны стоять в \`disable_functions\`: \`exec\`, \`putenv\`. Админка запускает установку пакетов через \`exec\`; Composer внутри вызывает \`putenv\`. Если их нет, страница инициализации отвечает ошибкой и пакеты не ставятся.
* **Рекомендуемые настройки**: выделенная память PHP не менее 128M
* **CMS**: DataLife Engine 20.0

## Установка [#установка]

### 1. Менеджер плагинов DLE [#1-менеджер-плагинов-dle]

1. Загрузите архив (\`upload/\` + \`install.xml\`).
2. **Панель → Плагины → Установить**.
3. Проверьте на диске:
   * \`engine/inc/devcraft.php\`
   * каталог \`devcraft/\`

### 2. Composer [#2-composer]

В каталоге \`devcraft/\` на сервере выполните:

\`\`\`bash
cd devcraft
composer install --no-dev
\`\`\`

Без каталога \`vendor/\` плагин выведет предупреждение в админке DLE и не загрузится.

Если модуль тянет shared DTO — в \`devcraft/composer.json\` должен быть \`devcraftclub/dev-tools\`:

\`\`\`bash
composer show devcraftclub/dev-tools
\`\`\`

### 3. Вручную [#3-вручную]

Скопируйте \`upload/\` в корень сайта, затем активируйте плагин в DLE.

## Как грузится админка [#как-грузится-админка]

1. \`engine/inc/devcraft.php\` — вход DLE
2. \`devcraft/init.php\` — autoload, bootstrap
3. \`Application::runAdmin()\` — страницы модуля Admin

AJAX: [точки входа](reference/back-end/entry_points).

## Структура \`devcraft/\` [#структура-devcraft]

\`\`\`
devcraft/
├── init.php, ajax.php
├── composer.json, vendor/
├── src/classes/, src/modules/Admin/
├── config/, locales/, cache/, logs/
engine/inc/devcraft.php
\`\`\`

## Первый запуск [#первый-запуск]

1. Откройте **DevCraft Admin** в админке DLE.
2. **Настройки** — язык, тема, пути ([подробнее](/dev/dle/devcraft_admin/guides/manage)).
3. При необходимости — логи и Telegram.

## Обновление [#обновление]

1. Бэкап \`devcraft/\` и настроек.
2. Новый архив через менеджер DLE.
3. \`composer install\`, если менялся lock.
4. Проверьте [changelog](changelog) и \`composer_required\` модулей.

## Производительность публичной страницы [#производительность-публичной-страницы]

\`engine/init.php\` поднимает DevCraft на каждом запросе сайта (autoload, карта модулей). На проде имеет смысл:

* \`composer dump-autoload --classmap-authoritative\` (и при возможности APCu) в \`devcraft/\`;
* \`opcache.validate_timestamps=0\` и сброс OPcache после выкладки.

Полный «ленивый» boot только при \`{devcraft…}\` в шаблоне — отдельный долг архитектуры.

## nginx: закрыть каталог \`devcraft/\` [#nginx-закрыть-каталог-devcraft]

Файлы \`.htaccess\` на nginx **не** действуют. Без отдельного правила снаружи могут читаться \`config/\`, \`logs/\`, \`cache/\`, \`vendor/\`, \`composer.phar\`.

Пример: весь \`/devcraft/\` закрыт, открыты только AJAX-вход, статика ядра и \`Public/\` модулей (подправьте \`fastcgi_pass\` под свой PHP-FPM):

\`\`\`nginx
location ^~ /devcraft/ {
	deny all;

	location ~ ^/devcraft/(ajax|bootstrap\\.ajax)\\.php$ {
		allow all;
		include        fastcgi_params;
		fastcgi_param  SCRIPT_FILENAME $document_root$fastcgi_script_name;
		fastcgi_pass   php-fpm;
	}

	location ^~ /devcraft/src/templates/core/assets/ {
		allow all;
		location ~ \\.(php|phtml|phar)$ { deny all; }
	}

	location ~ ^/devcraft/src/modules/[^/]+/Public/ {
		allow all;
		location ~ \\.(php|phtml|phar)$ { deny all; }
	}

	location ^~ /devcraft/cache/public_assets/ {
		allow all;
		location ~ \\.(php|phtml|phar|ser|json|log)$ { deny all; }
	}
}
\`\`\`

Вложенные \`location\` наследуют \`deny all\`, поэтому у каждого разрешённого блока нужен свой \`allow all\`.

## См. также [#см-также]

* [Начало работы](getting_started) — обзор плагина
* [Создание модуля](/dev/dle/devcraft_admin/guides/create_module) — первый сателлит
* [Fluent Types](/dev/dle/devcraft_admin/guides/fluent_types)
* [Миграция с MH Admin](migration)
* [Shared-пакеты](reference/back-end/shared_packages)
`,o={contents:[{heading:void 0,content:`**Ссылка:** скачать DevCraft Admin`},{heading:void 0,content:"Ставите на **DLE 21*&#x2A; — нужна линейка плагина &#x2A;*`210.*`** (актуально **210.4.3*&#x2A;). Для сайтов на DLE 20 берите пакеты ветки &#x2A;*`200.*`**. Подробнее: версионирование."},{heading:`требования`,content:`**Версия PHP**: 8.3`},{heading:`требования`,content:"**Расширения PHP**: `simplexml`, `libxml`, `intl`, `fileinfo`, `pdo_mysql`, `curl`, `mbstring`, `openssl`"},{heading:`требования`,content:"**Функции PHP** — не должны стоять в `disable_functions`: `exec`, `putenv`. Админка запускает установку пакетов через `exec`; Composer внутри вызывает `putenv`. Если их нет, страница инициализации отвечает ошибкой и пакеты не ставятся."},{heading:`требования`,content:`**Рекомендуемые настройки**: выделенная память PHP не менее 128M`},{heading:`требования`,content:`**CMS**: DataLife Engine 20.0`},{heading:`1-менеджер-плагинов-dle`,content:"Загрузите архив (`upload/` + `install.xml`)."},{heading:`1-менеджер-плагинов-dle`,content:`**Панель → Плагины → Установить**.`},{heading:`1-менеджер-плагинов-dle`,content:`Проверьте на диске:`},{heading:`1-менеджер-плагинов-dle`,content:"`engine/inc/devcraft.php`"},{heading:`1-менеджер-плагинов-dle`,content:"каталог `devcraft/`"},{heading:`2-composer`,content:"В каталоге `devcraft/` на сервере выполните:"},{heading:`2-composer`,content:"Без каталога `vendor/` плагин выведет предупреждение в админке DLE и не загрузится."},{heading:`2-composer`,content:"Если модуль тянет shared DTO — в `devcraft/composer.json` должен быть `devcraftclub/dev-tools`:"},{heading:`3-вручную`,content:"Скопируйте `upload/` в корень сайта, затем активируйте плагин в DLE."},{heading:`как-грузится-админка`,content:"`engine/inc/devcraft.php` — вход DLE"},{heading:`как-грузится-админка`,content:"`devcraft/init.php` — autoload, bootstrap"},{heading:`как-грузится-админка`,content:"`Application::runAdmin()` — страницы модуля Admin"},{heading:`как-грузится-админка`,content:`AJAX: точки входа.`},{heading:`первый-запуск`,content:`Откройте **DevCraft Admin** в админке DLE.`},{heading:`первый-запуск`,content:`**Настройки** — язык, тема, пути (подробнее).`},{heading:`первый-запуск`,content:`При необходимости — логи и Telegram.`},{heading:`обновление`,content:"Бэкап `devcraft/` и настроек."},{heading:`обновление`,content:`Новый архив через менеджер DLE.`},{heading:`обновление`,content:"`composer install`, если менялся lock."},{heading:`обновление`,content:"Проверьте changelog и `composer_required` модулей."},{heading:`производительность-публичной-страницы`,content:"`engine/init.php` поднимает DevCraft на каждом запросе сайта (autoload, карта модулей). На проде имеет смысл:"},{heading:`производительность-публичной-страницы`,content:"`composer dump-autoload --classmap-authoritative` (и при возможности APCu) в `devcraft/`;"},{heading:`производительность-публичной-страницы`,content:"`opcache.validate_timestamps=0` и сброс OPcache после выкладки."},{heading:`производительность-публичной-страницы`,content:"Полный «ленивый» boot только при `{devcraft…}` в шаблоне — отдельный долг архитектуры."},{heading:`nginx-закрыть-каталог-devcraft`,content:"Файлы `.htaccess` на nginx **не** действуют. Без отдельного правила снаружи могут читаться `config/`, `logs/`, `cache/`, `vendor/`, `composer.phar`."},{heading:`nginx-закрыть-каталог-devcraft`,content:"Пример: весь `/devcraft/` закрыт, открыты только AJAX-вход, статика ядра и `Public/` модулей (подправьте `fastcgi_pass` под свой PHP-FPM):"},{heading:`nginx-закрыть-каталог-devcraft`,content:"Вложенные `location` наследуют `deny all`, поэтому у каждого разрешённого блока нужен свой `allow all`."},{heading:`см-также`,content:`Начало работы — обзор плагина`},{heading:`см-также`,content:`Создание модуля — первый сателлит`},{heading:`см-также`,content:`Fluent Types`},{heading:`см-также`,content:`Миграция с MH Admin`},{heading:`см-также`,content:`Shared-пакеты`}],headings:[{id:`требования`,content:`Требования`},{id:`установка`,content:`Установка`},{id:`1-менеджер-плагинов-dle`,content:`1\\. Менеджер плагинов DLE`},{id:`2-composer`,content:`2\\. Composer`},{id:`3-вручную`,content:`3\\. Вручную`},{id:`как-грузится-админка`,content:`Как грузится админка`},{id:`структура-devcraft`,content:"Структура `devcraft/`"},{id:`первый-запуск`,content:`Первый запуск`},{id:`обновление`,content:`Обновление`},{id:`производительность-публичной-страницы`,content:`Производительность публичной страницы`},{id:`nginx-закрыть-каталог-devcraft`,content:"nginx: закрыть каталог `devcraft/`"},{id:`см-также`,content:`См. также`}]},s=[{depth:2,url:`#требования`,title:(0,n.jsx)(n.Fragment,{children:`Требования`})},{depth:2,url:`#установка`,title:(0,n.jsx)(n.Fragment,{children:`Установка`})},{depth:3,url:`#1-менеджер-плагинов-dle`,title:(0,n.jsx)(n.Fragment,{children:`1. Менеджер плагинов DLE`})},{depth:3,url:`#2-composer`,title:(0,n.jsx)(n.Fragment,{children:`2. Composer`})},{depth:3,url:`#3-вручную`,title:(0,n.jsx)(n.Fragment,{children:`3. Вручную`})},{depth:2,url:`#как-грузится-админка`,title:(0,n.jsx)(n.Fragment,{children:`Как грузится админка`})},{depth:2,url:`#структура-devcraft`,title:(0,n.jsxs)(n.Fragment,{children:[`Структура `,(0,n.jsx)(`code`,{children:`devcraft/`})]})},{depth:2,url:`#первый-запуск`,title:(0,n.jsx)(n.Fragment,{children:`Первый запуск`})},{depth:2,url:`#обновление`,title:(0,n.jsx)(n.Fragment,{children:`Обновление`})},{depth:2,url:`#производительность-публичной-страницы`,title:(0,n.jsx)(n.Fragment,{children:`Производительность публичной страницы`})},{depth:2,url:`#nginx-закрыть-каталог-devcraft`,title:(0,n.jsxs)(n.Fragment,{children:[`nginx: закрыть каталог `,(0,n.jsx)(`code`,{children:`devcraft/`})]})},{depth:2,url:`#см-также`,title:(0,n.jsx)(n.Fragment,{children:`См. также`})}];function c(e){let t={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:`Ссылка:`}),` `,(0,n.jsx)(t.a,{href:`https://devcraft.club/downloads/maharder-assets.4/`,children:`скачать DevCraft Admin`})]}),`
`,(0,n.jsxs)(t.p,{children:[`Ставите на `,(0,n.jsx)(t.strong,{children:`DLE 21`}),` — нужна линейка плагина `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`210.*`})}),` (актуально `,(0,n.jsx)(t.strong,{children:`210.4.3`}),`). Для сайтов на DLE 20 берите пакеты ветки `,(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:`200.*`})}),`. Подробнее: `,(0,n.jsx)(t.a,{href:`/dev/dle/devcraft_admin/reference/back-end/versioning`,children:`версионирование`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`требования`,children:`Требования`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Версия PHP`}),`: 8.3`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Расширения PHP`}),`: `,(0,n.jsx)(t.code,{children:`simplexml`}),`, `,(0,n.jsx)(t.code,{children:`libxml`}),`, `,(0,n.jsx)(t.code,{children:`intl`}),`, `,(0,n.jsx)(t.code,{children:`fileinfo`}),`, `,(0,n.jsx)(t.code,{children:`pdo_mysql`}),`, `,(0,n.jsx)(t.code,{children:`curl`}),`, `,(0,n.jsx)(t.code,{children:`mbstring`}),`, `,(0,n.jsx)(t.code,{children:`openssl`})]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Функции PHP`}),` — не должны стоять в `,(0,n.jsx)(t.code,{children:`disable_functions`}),`: `,(0,n.jsx)(t.code,{children:`exec`}),`, `,(0,n.jsx)(t.code,{children:`putenv`}),`. Админка запускает установку пакетов через `,(0,n.jsx)(t.code,{children:`exec`}),`; Composer внутри вызывает `,(0,n.jsx)(t.code,{children:`putenv`}),`. Если их нет, страница инициализации отвечает ошибкой и пакеты не ставятся.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Рекомендуемые настройки`}),`: выделенная память PHP не менее 128M`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`CMS`}),`: DataLife Engine 20.0`]}),`
`]})}),`
`,(0,n.jsx)(t.h2,{id:`установка`,children:`Установка`}),`
`,(0,n.jsx)(t.h3,{id:`1-менеджер-плагинов-dle`,children:`1. Менеджер плагинов DLE`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`Загрузите архив (`,(0,n.jsx)(t.code,{children:`upload/`}),` + `,(0,n.jsx)(t.code,{children:`install.xml`}),`).`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Панель → Плагины → Установить`}),`.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Проверьте на диске:`,`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.code,{children:`engine/inc/devcraft.php`})}),`
`,(0,n.jsxs)(t.li,{children:[`каталог `,(0,n.jsx)(t.code,{children:`devcraft/`})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.h3,{id:`2-composer`,children:`2. Composer`}),`
`,(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.p,{children:[`В каталоге `,(0,n.jsx)(t.code,{children:`devcraft/`}),` на сервере выполните:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`cd`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` devcraft`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`composer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` install`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:` --no-dev`})]})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Без каталога `,(0,n.jsx)(t.code,{children:`vendor/`}),` плагин выведет предупреждение в админке DLE и не загрузится.`]})]}),`
`,(0,n.jsxs)(t.p,{children:[`Если модуль тянет shared DTO — в `,(0,n.jsx)(t.code,{children:`devcraft/composer.json`}),` должен быть `,(0,n.jsx)(t.code,{children:`devcraftclub/dev-tools`}),`:`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="m 4,4 a 1,1 0 0 0 -0.7070312,0.2929687 1,1 0 0 0 0,1.4140625 L 8.5859375,11 3.2929688,16.292969 a 1,1 0 0 0 0,1.414062 1,1 0 0 0 1.4140624,0 l 5.9999998,-6 a 1.0001,1.0001 0 0 0 0,-1.414062 L 4.7070312,4.2929687 A 1,1 0 0 0 4,4 Z m 8,14 a 1,1 0 0 0 -1,1 1,1 0 0 0 1,1 h 8 a 1,1 0 0 0 1,-1 1,1 0 0 0 -1,-1 z" fill="currentColor" /></svg>`,children:(0,n.jsx)(t.code,{children:(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#6F42C1`,"--shiki-dark":`#B392F0`},children:`composer`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` show`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#9ECBFF`},children:` devcraftclub/dev-tools`})]})})})}),`
`,(0,n.jsx)(t.h3,{id:`3-вручную`,children:`3. Вручную`}),`
`,(0,n.jsxs)(t.p,{children:[`Скопируйте `,(0,n.jsx)(t.code,{children:`upload/`}),` в корень сайта, затем активируйте плагин в DLE.`]}),`
`,(0,n.jsx)(t.h2,{id:`как-грузится-админка`,children:`Как грузится админка`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`engine/inc/devcraft.php`}),` — вход DLE`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`devcraft/init.php`}),` — autoload, bootstrap`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`Application::runAdmin()`}),` — страницы модуля Admin`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`AJAX: `,(0,n.jsx)(t.a,{href:`reference/back-end/entry_points`,children:`точки входа`}),`.`]}),`
`,(0,n.jsxs)(t.h2,{id:`структура-devcraft`,children:[`Структура `,(0,n.jsx)(t.code,{children:`devcraft/`})]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`devcraft/`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`├── init.php, ajax.php`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`├── composer.json, vendor/`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`├── src/classes/, src/modules/Admin/`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`├── config/, locales/, cache/, logs/`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{children:`engine/inc/devcraft.php`})})]})})}),`
`,(0,n.jsx)(t.h2,{id:`первый-запуск`,children:`Первый запуск`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`Откройте `,(0,n.jsx)(t.strong,{children:`DevCraft Admin`}),` в админке DLE.`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:`Настройки`}),` — язык, тема, пути (`,(0,n.jsx)(t.a,{href:`/dev/dle/devcraft_admin/guides/manage`,children:`подробнее`}),`).`]}),`
`,(0,n.jsx)(t.li,{children:`При необходимости — логи и Telegram.`}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`обновление`,children:`Обновление`}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:[`Бэкап `,(0,n.jsx)(t.code,{children:`devcraft/`}),` и настроек.`]}),`
`,(0,n.jsx)(t.li,{children:`Новый архив через менеджер DLE.`}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`composer install`}),`, если менялся lock.`]}),`
`,(0,n.jsxs)(t.li,{children:[`Проверьте `,(0,n.jsx)(t.a,{href:`changelog`,children:`changelog`}),` и `,(0,n.jsx)(t.code,{children:`composer_required`}),` модулей.`]}),`
`]}),`
`,(0,n.jsx)(t.h2,{id:`производительность-публичной-страницы`,children:`Производительность публичной страницы`}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.code,{children:`engine/init.php`}),` поднимает DevCraft на каждом запросе сайта (autoload, карта модулей). На проде имеет смысл:`]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`composer dump-autoload --classmap-authoritative`}),` (и при возможности APCu) в `,(0,n.jsx)(t.code,{children:`devcraft/`}),`;`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.code,{children:`opcache.validate_timestamps=0`}),` и сброс OPcache после выкладки.`]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:[`Полный «ленивый» boot только при `,(0,n.jsx)(t.code,{children:`{devcraft…}`}),` в шаблоне — отдельный долг архитектуры.`]}),`
`,(0,n.jsxs)(t.h2,{id:`nginx-закрыть-каталог-devcraft`,children:[`nginx: закрыть каталог `,(0,n.jsx)(t.code,{children:`devcraft/`})]}),`
`,(0,n.jsxs)(t.p,{children:[`Файлы `,(0,n.jsx)(t.code,{children:`.htaccess`}),` на nginx `,(0,n.jsx)(t.strong,{children:`не`}),` действуют. Без отдельного правила снаружи могут читаться `,(0,n.jsx)(t.code,{children:`config/`}),`, `,(0,n.jsx)(t.code,{children:`logs/`}),`, `,(0,n.jsx)(t.code,{children:`cache/`}),`, `,(0,n.jsx)(t.code,{children:`vendor/`}),`, `,(0,n.jsx)(t.code,{children:`composer.phar`}),`.`]}),`
`,(0,n.jsxs)(t.p,{children:[`Пример: весь `,(0,n.jsx)(t.code,{children:`/devcraft/`}),` закрыт, открыты только AJAX-вход, статика ядра и `,(0,n.jsx)(t.code,{children:`Public/`}),` модулей (подправьте `,(0,n.jsx)(t.code,{children:`fastcgi_pass`}),` под свой PHP-FPM):`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(t.pre,{className:`shiki shiki-themes github-light github-dark`,style:{"--shiki-light":`#24292e`,"--shiki-dark":`#e1e4e8`,"--shiki-light-bg":`#fff`,"--shiki-dark-bg":`#24292e`},tabIndex:`0`,icon:`<svg viewBox="0 0 24 24"><path d="M 6,1 C 4.354992,1 3,2.354992 3,4 v 16 c 0,1.645008 1.354992,3 3,3 h 12 c 1.645008,0 3,-1.354992 3,-3 V 8 7 A 1.0001,1.0001 0 0 0 20.707031,6.2929687 l -5,-5 A 1.0001,1.0001 0 0 0 15,1 h -1 z m 0,2 h 7 v 3 c 0,1.645008 1.354992,3 3,3 h 3 v 11 c 0,0.564129 -0.435871,1 -1,1 H 6 C 5.4358712,21 5,20.564129 5,20 V 4 C 5,3.4358712 5.4358712,3 6,3 Z M 15,3.4140625 18.585937,7 H 16 C 15.435871,7 15,6.5641288 15,6 Z" fill="currentColor" /></svg>`,children:(0,n.jsxs)(t.code,{children:[(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`location`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ^~`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#DBEDFF`},children:` /devcraft/ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`	deny `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`all`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`	location`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ~`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#DBEDFF`},children:` ^/devcraft/(ajax|bootstrap\\.ajax)\\.php$ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		allow `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`all`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		include `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`       fastcgi_params;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		fastcgi_param `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:` SCRIPT_FILENAME $document_root$fastcgi_script_name;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		fastcgi_pass `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`  php-fpm;`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`	}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`	location`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ^~`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#DBEDFF`},children:` /devcraft/src/templates/core/assets/ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		allow `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`all`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		location`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ~`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#DBEDFF`},children:` \\.(php|phtml|phar)$ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` deny `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`all`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`	}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`	location`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ~`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#DBEDFF`},children:` ^/devcraft/src/modules/[^/]+/Public/ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		allow `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`all`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		location`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ~`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#DBEDFF`},children:` \\.(php|phtml|phar)$ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` deny `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`all`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`	}`})}),`
`,(0,n.jsx)(t.span,{className:`line`}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`	location`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ^~`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#DBEDFF`},children:` /devcraft/cache/public_assets/ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		allow `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`all`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`;`})]}),`
`,(0,n.jsxs)(t.span,{className:`line`,children:[(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:`		location`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` ~`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#032F62`,"--shiki-dark":`#DBEDFF`},children:` \\.(php|phtml|phar|ser|json|log)$ `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`{`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#D73A49`,"--shiki-dark":`#F97583`},children:` deny `}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#005CC5`,"--shiki-dark":`#79B8FF`},children:`all`}),(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`; }`})]}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`	}`})}),`
`,(0,n.jsx)(t.span,{className:`line`,children:(0,n.jsx)(t.span,{style:{"--shiki-light":`#24292E`,"--shiki-dark":`#E1E4E8`},children:`}`})})]})})}),`
`,(0,n.jsxs)(t.p,{children:[`Вложенные `,(0,n.jsx)(t.code,{children:`location`}),` наследуют `,(0,n.jsx)(t.code,{children:`deny all`}),`, поэтому у каждого разрешённого блока нужен свой `,(0,n.jsx)(t.code,{children:`allow all`}),`.`]}),`
`,(0,n.jsx)(t.h2,{id:`см-также`,children:`См. также`}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.a,{href:`getting_started`,children:`Начало работы`}),` — обзор плагина`]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.a,{href:`/dev/dle/devcraft_admin/guides/create_module`,children:`Создание модуля`}),` — первый сателлит`]}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`/dev/dle/devcraft_admin/guides/fluent_types`,children:`Fluent Types`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`migration`,children:`Миграция с MH Admin`})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.a,{href:`reference/back-end/shared_packages`,children:`Shared-пакеты`})}),`
`]})]})}function l(e={}){let{wrapper:t}=e.components||{};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(c,{...e})}):c(e)}export{a as _markdown,l as default,r as frontmatter,i as lastModified,o as structuredData,s as toc};