# offerto — статический лендинг

Самодостаточный лендинг на чистых HTML/CSS/JS. Никакой сборки, никакой базы —
просто три файла + логотип. Кнопки ведут на форму заявки (письмо на igrobzor974@gmail.com).

## Файлы

- `index.html` — разметка
- `styles.css` — стили (бренд offerto: зелёный + золото)
- `script.js` — контент секций, ROI-калькулятор, форма заявки, анимации
- `logo.png` — логотип

## Как посмотреть локально

Просто откройте `index.html` в браузере (двойной клик). Либо статический сервер:
```
npx serve .
```

## Как выложить в интернет (3 варианта)

### 1. Netlify Drop — самый быстрый, БЕЗ GitHub (2 минуты)
1. Откройте https://app.netlify.com/drop
2. Перетащите папку `landing-static` целиком в окно браузера.
3. Готово — получите ссылку вида `https://random-name.netlify.app`.

### 2. GitHub Pages (нужен GitHub-аккаунт)
1. Создайте на github.com новый **публичный** репозиторий, например `offerto-landing`.
2. В терминале из этой папки:
   ```
   cd landing-static
   git init
   git add .
   git commit -m "offerto static landing"
   git branch -M main
   git remote add origin https://github.com/ВАШ_ЛОГИН/offerto-landing.git
   git push -u origin main
   ```
3. На GitHub: репозиторий → Settings → Pages → Source: `main`, папка `/root` → Save.
4. Через минуту ссылка: `https://ВАШ_ЛОГИН.github.io/offerto-landing/`.

> Примечание: у папки появится своя `.git` — это нормально, лендинг живёт отдельно от
> основного приложения. Если хотите избежать вложенного репозитория, скопируйте папку
> `landing-static` в отдельное место на диске и выполните команды там.

### 3. Vercel (drag&drop или CLI)
- Через сайт: vercel.com → Add New → Project → загрузить папку.
- Или CLI: `npx vercel` из папки `landing-static`.

## Что можно улучшить позже

- Форма сейчас открывает почтовый клиент посетителя (mailto). Чтобы заявки падали в ящик
  автоматически — подключить Formspree (бесплатно, 5 минут) или Google-форму.
