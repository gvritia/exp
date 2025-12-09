const express = require('express');
const path = require('path');
const logger = require('./middleware/logger');
const eventsRouter = require('./routes/eventsRoutes');

const app = express();
const PORT = 3000;

// Собственный middleware-логгер
app.use(logger);

// Парсинг тела запросов
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Раздача статики
app.use(express.static(path.join(__dirname, 'public')));

// Маршруты API для ленты событий
app.use('/api/events', eventsRouter);

// 404 для неизвестных маршрутов API
app.use((req, res) => {
  res.status(404).json({ message: 'Ресурс не найден' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
