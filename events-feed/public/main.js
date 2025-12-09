console.log('Happy developing ✨')
const eventsContainer = document.getElementById('events-container');
const form = document.getElementById('event-form');

async function loadEvents() {
    const res = await fetch('/api/events');
    const events = await res.json();

    eventsContainer.innerHTML = '';

    if (events.length === 0) {
        eventsContainer.textContent = 'Пока нет событий.';
        return;
    }

    events.forEach((event) => {
        const card = document.createElement('div');
        card.className = "card shadow-sm";

        card.innerHTML = `
  <div class="card-body">
    <div class="d-flex justify-content-between">
      <h5 class="card-title mb-1">${event.title}</h5>
      <span class="badge text-bg-secondary">${event.type}/${event.importance}</span>
    </div>

    <div class="text-muted" style="font-size: 13px;">
      ${new Date(event.createdAt).toLocaleString()}
    </div>

    <p class="card-text mt-2">${event.description || ''}</p>

    <button data-id="${event.id}" class="btn btn-sm btn-danger delete-btn">
      Удалить
    </button>
  </div>
`;


        eventsContainer.appendChild(card);
    });

    // навешиваем обработчики удаления
    document.querySelectorAll('.delete-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const id = btn.getAttribute('data-id');
            await fetch(`/api/events/${id}`, {
                method: 'DELETE'
            });
            await loadEvents();
        });
    });
}

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const body = {
        title: formData.get('title'),
        description: formData.get('description'),
        type: formData.get('type'),
        importance: formData.get('importance')
    };

    await fetch('/api/events', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(body)
    });

    form.reset();
    await loadEvents();
});

loadEvents();
