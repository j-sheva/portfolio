# Як зібрати й запустити портфоліо

## Що треба один раз встановити

- **Node.js** (версія LTS) з nodejs.org
- **Git** і акаунт на **GitHub**
- **Claude Code** (у тебе вже є)
- Акаунт на **vercel.com** — заходь через GitHub

## 1. Збірка в Claude Code

1. Розпакуй цей архів у порожню папку, наприклад `yuliia-portfolio`.
2. Відкрий цю папку в Claude Code.
3. Встав такий запит:

```
Read BUILD_BRIEF.md fully, then build the site phase by phase.
Stop after each phase, run it locally and tell me what to check in the browser.
```

4. Після кожної фази відкривай http://localhost:3000 і кажи, що поправити.

## 2. GitHub

1. На GitHub створи новий порожній репозиторій, наприклад `portfolio`.
2. Попроси Claude Code: «Push this project to my GitHub repo <посилання на репозиторій>».

## 3. Vercel

1. На vercel.com: Add New → Project → обери репозиторій `portfolio` → Deploy.
2. Через хвилину сайт буде доступний за адресою вигляду `portfolio-xxx.vercel.app`.
3. Відтепер кожна зміна на GitHub автоматично оновлює сайт.
4. Власний домен — за бажанням, приблизно $10–15 на рік. Підключається в налаштуваннях проєкту на Vercel, розділ Domains.

## 4. Аналітика (Microsoft Clarity і Google Analytics)

ID обох інструментів лежать у `content/home.json` у блоці `meta`:
- `"clarityId"`: Project ID з clarity.microsoft.com (Settings → Overview);
- `"gaId"`: Measurement ID з analytics.google.com (Admin → Data streams), має вигляд `G-XXXXXXXXXX`.

Їх також можна задати змінними `NEXT_PUBLIC_CLARITY_ID` і `NEXT_PUBLIC_GA_ID` у Vercel → Settings → Environment Variables (тоді зроби Redeploy). Якщо ID порожній, інструмент просто не вантажиться.

Як працює згода: поки відвідувач не натиснув «Accept», обидва інструменти працюють без кук (Clarity у режимі без кук, Google Analytics через Consent Mode v2 зі значенням «denied»). Після «Accept» вмикаються куки, записи сесій у Clarity і власні події (відкриття кейсу, завантаження CV, зміна теми тощо). «Reject» або «Cookie settings» у футері повертають усе назад і видаляють куки аналітики. Сторінка `/privacy` пояснює це відвідувачам.

Перші дані в Clarity з'являються приблизно через 30 хвилин, у Google Analytics у звіті Realtime одразу, а в звичайних звітах приблизно через добу.

## 5. Як потім правити тексти самій

1. Відкрий свій репозиторій на GitHub.
2. Тексти головної: `content/home.json`. Тексти кейсів: `content/cases/<назва-кейсу>.mdx`.
3. Натисни олівець (Edit), зміни текст, натисни Commit changes.
4. Приблизно за хвилину Vercel оновить сайт.

У `home.json` змінюй лише текст у лапках праворуч від двокрапки й не видаляй коми й дужки.

## Що ще лишилось на потім

- **Ще скриншоти Care for Kids (за бажанням):** вільні місця описані в `design/image-slots/` і в коментарях `TODO(screenshots)` у файлах кейсів.
- **CV:** місяць завершення роботи в Cobalt.
- **Твоє вичитування текстів:** після нього правки вносяться прямо в `content/`.
