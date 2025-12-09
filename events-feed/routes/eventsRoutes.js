const express = require('express');
const {
  getEvents,
  getEvent,
  addEvent,
  removeEvent
} = require('../controllers/eventsController');

const router = express.Router();

// Лента событий
router.get('/', getEvents);

// Получить одно событие по id
router.get('/:id', getEvent);

// Добавить новое событие
router.post('/', addEvent);

// Удалить событие
router.delete('/:id', removeEvent);

module.exports = router;
