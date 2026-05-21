# Cat Mood Bot 🐱

Telegram-бот, який надсилає цікаві факти та фото котів українською мовою.

## Можливості

- 🐾 **Факт** — випадковий цікавий факт про котів (перекладається українською автоматично)
- 📸 **Фото** — випадкове фото кота
- 🐱 **Фото + факт** — фото і факт разом

## Технології

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [grammY](https://grammy.dev/) — фреймворк для Telegram-ботів
- [The Cat API](https://thecatapi.com/) — фото котів
- [CatFact Ninja](https://catfact.ninja/) — факти про котів
- [MyMemory API](https://mymemory.translated.net/) — переклад на українську

## Запуск локально

1. Клонуй репозиторій:
```bash
git clone https://github.com/k-skrypko/cat-mood-bot.git
cd cat-mood-bot
```

2. Встанови залежності:
```bash
npm install
```

3. Створи файл `.env`:
```
BOT_TOKEN=твій_токен_від_BotFather
```

4. Запусти бота:
```bash
npm run dev
```

## Скрипти

| Команда | Опис |
|---|---|
| `npm run dev` | Запуск в режимі розробки |
| `npm run build` | Компіляція TypeScript |
| `npm start` | Запуск скомпільованої версії |
