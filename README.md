# HackTheGap Landing Page 🚀

Лендинг страница для привлечения первых пользователей на бета-тест HackTheGap - AI-платформы для обучения через YouTube.

## 🎯 Особенности

- ⏰ **Таймер обратного отсчета** до 17.11.2025 10:00
- 📧 **Сбор email** для бета-теста
- 📱 **Полностью адаптивный** дизайн (mobile-first)
- 🎨 **Современный UI** с градиентами и анимациями
- 🔥 **Создание ажиотажа** с счетчиком регистраций
- 💾 **LocalStorage** для сохранения данных

## 🚀 Быстрый старт

### Установка зависимостей

```bash
cd landing
npm install
```

### Запуск в режиме разработки

```bash
npm start
```

Откроется браузер на `http://localhost:3000`

### Сборка для продакшена

```bash
npm run build
```

Создаст оптимизированную сборку в папке `build/`

## 📦 Деплой на GitHub Pages

### 1. Установите gh-pages (если еще не установлен)

```bash
npm install --save-dev gh-pages
```

### 2. Обновите homepage в package.json

Замените `yourusername` на ваш GitHub username:

```json
"homepage": "https://yourusername.github.io/HackTheGap"
```

### 3. Задеплойте

```bash
npm run deploy
```

Это автоматически:
- Соберет проект (`npm run build`)
- Создаст ветку `gh-pages`
- Загрузит сборку на GitHub

### 4. Настройте GitHub Pages

1. Перейдите в Settings вашего репозитория
2. Найдите раздел "Pages"
3. В Source выберите ветку `gh-pages`
4. Сохраните

Ваш сайт будет доступен по адресу: `https://yourusername.github.io/HackTheGap`

## 📊 Управление данными

### Просмотр собранных email

Откройте консоль браузера и выполните:

```javascript
// Получить все email
JSON.parse(localStorage.getItem('hackthegap_emails'))

// Экспортировать в CSV
const emails = JSON.parse(localStorage.getItem('hackthegap_emails') || '[]');
const csv = emails.map(e => `${e.email},${e.timestamp}`).join('\n');
console.log('Email,Timestamp\n' + csv);
```

### Сброс данных

```javascript
// Очистить все данные
localStorage.removeItem('hackthegap_emails');
localStorage.removeItem('hackthegap_submitted');
localStorage.removeItem('hackthegap_signup_count');
```

## 🎨 Кастомизация

### Изменить дату запуска

В `src/App.js` найдите:

```javascript
const targetDate = new Date('2025-11-17T10:00:00').getTime();
```

### Изменить начальный счетчик регистраций

В `src/App.js` найдите:

```javascript
const [signupCount, setSignupCount] = useState(73);
```

### Изменить цвета

В `src/App.css` измените CSS переменные:

```css
:root {
  --primary-500: #6366F1;
  --secondary-500: #A855F7;
  /* ... */
}
```

## 📱 Адаптивность

Лендинг полностью адаптирован под:
- 📱 Мобильные устройства (< 640px)
- 📱 Планшеты (640px - 1023px)
- 💻 Десктоп (1024px+)

## 🔧 Технологии

- **React 19** - UI библиотека
- **CSS3** - Стилизация с градиентами и анимациями
- **LocalStorage** - Хранение данных
- **GitHub Pages** - Хостинг

## 📝 Структура проекта

```
landing/
├── public/
│   ├── index.html          # HTML шаблон
│   └── favicon.ico         # Иконка сайта
├── src/
│   ├── App.js              # Главный компонент
│   ├── App.css             # Стили
│   └── index.js            # Точка входа
├── package.json            # Зависимости
└── README.md              # Документация
```

## 🎯 Основные компоненты

### Countdown
Таймер обратного отсчета до закрытия бета-теста

### EmailSignup
Форма для сбора email адресов

### Hero Section
Главная секция с заголовком и CTA

### Features
Ключевые преимущества продукта

### How It Works
Объяснение работы в 3 шага

## 🐛 Troubleshooting

### Проблема: Белый экран после деплоя

**Решение**: Убедитесь, что `homepage` в `package.json` правильно настроен:

```json
"homepage": "https://yourusername.github.io/HackTheGap"
```

### Проблема: 404 ошибка на GitHub Pages

**Решение**: 
1. Проверьте, что ветка `gh-pages` создана
2. В настройках репозитория выберите правильную ветку для Pages

### Проблема: Таймер показывает неправильное время

**Решение**: Проверьте часовой пояс в коде:

```javascript
const targetDate = new Date('2025-11-17T10:00:00').getTime();
```

## 📈 Метрики

Для отслеживания конверсии добавьте Google Analytics или другой сервис аналитики в `public/index.html`.

## 🤝 Contributing

1. Fork репозиторий
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📄 License

MIT License - используйте свободно!

## 📞 Контакты

- Email: contact@hackthegap.com
- GitHub: [@yourusername](https://github.com/yourusername)

---

**Создано с ❤️ для HackTheGap**
