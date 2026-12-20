# CoreX Team — VK Mini App

Фронтенд-only VK Mini App «CoreX Team» для официальной веб-студии CoreX Studio.

- ID приложения ВКонтакте: **54981680**
- Целевой чат/сообщество: `peer_id: -243795335`
- Хостинг: **GitHub Pages** (только `frontend/`)
- Стек: React + TypeScript + Vite + `@vkontakte/vkui` + `@vkontakte/icons` + `@vkontakte/vk-bridge`

Бэкенда нет: заявка отправляется прямо из браузера через VK Bridge.

## Структура

```text
frontend/                     React-приложение
  src/App.tsx                 экраны и UX в стиле VK Testers
  src/api.ts                  VK Bridge: токен, отчёт, messages.send, кулдаун
  src/vk-emojis.tsx           нативные PNG-эмодзи VK (1x/2x)
  src/assets/emoji/           PNG-файлы из официального CDN ВКонтакте
  src/data/questions.ts       банки вопросов
  src/styles.css              стили в токенах VKUI
.github/workflows/deploy.yml  сборка и деплой frontend/dist на GitHub Pages
```

## Что реализовано

### UI в стиле VK Testers

- Автоматическая светлая/тёмная тема через `VKWebAppUpdateConfig` и `VKWebAppGetConfig`.
- Главный экран: синяя hero-шапка, карточка с нахлёстом, приветствие с аватаром, выбор направления через `RichCell`.
- Экран теста: `PanelHeaderBack` с подтверждением выхода через `Alert`, `Progress`, счётчик вопроса, `Radio` / `Checkbox` / `Textarea`, фиксированная нижняя кнопка.
- Экран статуса: `Placeholder`, детали заявки и кулдаун 7 дней, кнопка возврата через `VKWebAppClose`.
- Никаких Unicode/system emoji: все визуальные эмодзи — официальные PNG ВКонтакте с `srcSet` `1x`/`2x`.

### Отправка заявки без сервера

При нажатии «Отправить заявку» на последнем вопросе:

1. `bridge.send('VKWebAppGetAuthToken', { app_id: 54981680, scope: 'messages' })`.
2. Формируется отчёт: направление, имя и `@id`, время прохождения, пронумерованные вопросы и ответы.
3. Отчёт режется на части по ~3500 символов с сохранением границ абзацев.
4. Каждая часть отправляется через `bridge.send('VKWebAppCallAPIMethod', ...)`:
   - `method: 'messages.send'`
   - `peer_id: -243795335`
   - уникальный `random_id`
   - `access_token` из шага 1
   - `v: '5.199'`

Если авторизация отклонена или VK API вернул ошибку, показывается уведомление с кнопкой
«Открыть диалог с сообществом», текст заявки копируется в буфер обмена и дополнительно
отображается в поле для ручной отправки. Также доступна повторная автоматическая отправка.

### Кулдаун

После успешной отправки дата сохраняется в `localStorage` и дублируется в `VKWebAppStorage`.
Повторная подача блокируется на **7 дней**; на главном экране и экране статуса показывается
дата следующей попытки.

## Локальный запуск

```bash
cd frontend
npm install
npm run dev
```

Переменные окружения не нужны: все env-переменные удалены.
Для production-сборки:

```bash
npm run build
```

Результат — `frontend/dist`.

## Деплой на GitHub Pages

1. В настройках репозитория включите Pages с источником **GitHub Actions**.
2. Запушьте изменения в `main`.
3. Workflow `.github/workflows/deploy.yml` установит зависимости, выполнит `npm run build`
   и задеплоит `frontend/dist`.

Дополнительные repository variables и secrets не требуются. Сборка использует `base: './'`,
поэтому корректно работает и на `https://<user>.github.io/<repo>/`.

## Настройка ВКонтакте

- Приложение Mini Apps должно иметь ID **54981680**.
- Нужно разрешить scopes `messages` для `VKWebAppGetAuthToken`.
- У пользователя должно быть право писать в сообщество/чат `peer_id: -243795335`.
- Серверный токен сообщества не используется и не хранится в проекте.

> Если ранее в чате или репозитории публиковались токены VK или GitHub PAT, отзовите и
> перевыпустите их.
