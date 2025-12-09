const {
  getAllEvents,
  getEventById,
  createEvent,
  deleteEvent
} = require('../data/events');

// GET /api/events?type=&importance=&limit=
function getEvents(req, res) {
  const { type, importance, limit } = req.query;

  const events = getAllEvents({ type, importance, limit });
  res.json(events);
}

// GET /api/events/:id
function getEvent(req, res) {
  const id = parseInt(req.params.id, 10);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Некорректный id' });
  }

  const event = getEventById(id);
  if (!event) {
    return res.status(404).json({ message: 'Событие не найдено' });
  }

  res.json(event);
}

// POST /api/events
function addEvent(req, res) {
  const { title, description, type, importance } = req.body;

  if (!title) {
    return res.status(400).json({ message: 'Поле title обязательно' });
  }

  const event = createEvent({ title, description, type, importance });
  res.status(201).json(event);
}

// DELETE /api/events/:id
function removeEvent(req, res) {
  const id = parseInt(req.params.id, 10);

  if (Number.isNaN(id)) {
    return res.status(400).json({ message: 'Некорректный id' });
  }

  const deleted = deleteEvent(id);
  if (!deleted) {
    return res.status(404).json({ message: 'Событие не найдено' });
  }

  res.json({ message: 'Событие удалено', event: deleted });
}

module.exports = {
  getEvents,
  getEvent,
  addEvent,
  removeEvent
};
