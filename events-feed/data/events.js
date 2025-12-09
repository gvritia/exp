let events = [
  {
    id: 1,
    title: 'Система запущена',
    description: 'Приложение стартовало без ошибок',
    type: 'system',           // system | user | alert и т.п.
    importance: 'info',       // info | warning | error
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Новый пользователь',
    description: 'Пользователь @admin вошел в систему',
    type: 'user',
    importance: 'info',
    createdAt: new Date().toISOString()
  }
];

let nextId = 3;

function getAllEvents({ type, importance, limit }) {
  let result = [...events];

  if (type) {
    result = result.filter((e) => e.type === type);
  }

  if (importance) {
    result = result.filter((e) => e.importance === importance);
  }

  if (limit) {
    const parsedLimit = parseInt(limit, 10);
    if (!Number.isNaN(parsedLimit) && parsedLimit > 0) {
      result = result.slice(0, parsedLimit);
    }
  }

  return result;
}

function getEventById(id) {
  return events.find((e) => e.id === id);
}

function createEvent({ title, description, type, importance }) {
  const newEvent = {
    id: nextId++,
    title,
    description: description || '',
    type: type || 'user',
    importance: importance || 'info',
    createdAt: new Date().toISOString()
  };

  events.unshift(newEvent); // добавляем в начало как свежий ивент
  return newEvent;
}

function deleteEvent(id) {
  const index = events.findIndex((e) => e.id === id);
  if (index === -1) return null;

  const [removed] = events.splice(index, 1);
  return removed;
}

module.exports = {
  getAllEvents,
  getEventById,
  createEvent,
  deleteEvent
};
