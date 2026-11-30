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

## 4. Аналітика (Microsoft Clarity)

1. На clarity.microsoft.com: New project → адреса сайту → скопіюй Project ID (коротка комбінація літер і цифр).
2. Встав його в `content/home.json` у поле `"clarityId": ""` (між лапками) і збережи. Або додай змінну `NEXT_PUBLIC_CLARITY_ID` у Vercel → Settings → Environment Variables і зроби Redeploy.
3. Через хвилину після деплою Clarity почне отримувати дані. Перші записи сесій з'являються в кабінеті приблизно за 30 хвилин.

Як це працює: поки відвідувач не натиснув «Accept», Clarity працює без кук (бачить кліки і скрол, але не зв'язує візити). Після «Accept» вмикаються повні записи сесій. «Reject» або «Cookie settings» у футері повертають усе назад. Сторінка `/privacy` пояснює це відвідувачам.

Google Analytics поки не підключений. Якщо знадобиться, банер і згода вже готові: треба лише додати сам GA.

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
