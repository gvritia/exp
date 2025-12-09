# 📘 Лента событий — Express.js приложение

Приложение реализует простое API и веб-страницу для работы с лентой событий. Создано для контрольной работы: демонстрирует маршруты, middleware, работу с параметрами, обработку тела запроса и раздачу статики.

---

## 🚀 Запуск

```bash
npm install
npm start
```

Открыть в браузере:
**[http://localhost:3000](http://localhost:3000)**

---

## 📁 Структура проекта

```
app.js               — основной сервер Express
routes/              — маршруты API
controllers/         — логика обработки запросов
data/                — хранилище событий (in-memory)
middleware/          — собственный middleware (логгер)
public/              — статические файлы (HTML, JS)
```

---

## 🛣 Основные маршруты API

### **GET /api/events**

Получить список событий.
Поддерживает query-параметры:
`type`, `importance`, `limit`

### **GET /api/events/:id**

Получить событие по ID.

### **POST /api/events**

Создать событие (`req.body`):

```json
{
  "title": "Пример",
  "description": "Описание",
  "type": "user",
  "importance": "info"
}
```

### **DELETE /api/events/:id**

Удалить событие.

---

## 🧩 Middleware

Файл `middleware/logger.js` — простой логгер запросов
(метод, URL, статус, время выполнения).

---

## 🌐 Статические файлы

Папка **public/**:

* `index.html` — интерфейс на Bootstrap
* `main.js` — получение/добавление/удаление событий через API

---

## 📸 Скриншот приложения

<img width="1582" height="904" alt="image" src="https://github.com/user-attachments/assets/f1597fe5-0ed6-4656-88fd-634b0d9a5ffd" />


---

