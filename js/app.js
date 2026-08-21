(function () {
  'use strict';

  const STORAGE_KEY = 'gestor-tareas:tareas';

  const elements = {
    form: document.getElementById('task-form'),
    titleInput: document.getElementById('task-title'),
    descriptionInput: document.getElementById('task-description'),
    list: document.getElementById('task-list'),
    count: document.getElementById('task-count'),
    emptyState: document.getElementById('empty-state'),
    filterButtons: document.querySelectorAll('[data-filter]'),
  };

  let tasks = [];
  let currentFilter = 'all';
  let editingTaskId = null;

  function generateId() {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return String(Date.now()) + String(Math.random()).slice(2);
  }

  function loadTasks() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      console.warn('No se pudieron cargar las tareas desde localStorage:', error);
      return [];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.warn('No se pudieron guardar las tareas en localStorage:', error);
    }
  }

  function getFilteredTasks() {
    if (currentFilter === 'pending') {
      return tasks.filter((task) => !task.completed);
    }
    if (currentFilter === 'completed') {
      return tasks.filter((task) => task.completed);
    }
    return tasks;
  }

  function formatCount(total) {
    if (total === 1) return '1 tarea';
    return `${total} tareas`;
  }

  function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' task-item--completed' : '');
    li.dataset.id = task.id;

    if (editingTaskId === task.id) {
      li.appendChild(createEditForm(task));
      return li;
    }

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'task-item__checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', task.completed ? 'Marcar como pendiente' : 'Marcar como completada');
    checkbox.addEventListener('change', () => toggleTask(task.id));

    const body = document.createElement('div');
    body.className = 'task-item__body';

    const title = document.createElement('p');
    title.className = 'task-item__title';
    title.textContent = task.title;

    body.appendChild(title);

    if (task.description) {
      const description = document.createElement('p');
      description.className = 'task-item__description';
      description.textContent = task.description;
      body.appendChild(description);
    }

    const actions = document.createElement('div');
    actions.className = 'task-item__actions';

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'btn btn--secondary';
    editButton.textContent = 'Editar';
    editButton.addEventListener('click', () => startEditing(task.id));

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'btn btn--danger';
    deleteButton.textContent = 'Eliminar';
    deleteButton.addEventListener('click', () => deleteTask(task.id));

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);

    li.appendChild(checkbox);
    li.appendChild(body);
    li.appendChild(actions);

    return li;
  }

  function createEditForm(task) {
    const form = document.createElement('form');
    form.className = 'task-item__edit-form';
    form.addEventListener('submit', (event) => handleEditSubmit(event, task.id));

    const titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.name = 'title';
    titleInput.value = task.title;
    titleInput.required = true;
    titleInput.maxLength = 200;
    titleInput.setAttribute('aria-label', 'Título de la tarea');

    const descriptionInput = document.createElement('input');
    descriptionInput.type = 'text';
    descriptionInput.name = 'description';
    descriptionInput.value = task.description || '';
    descriptionInput.maxLength = 500;
    descriptionInput.setAttribute('aria-label', 'Descripción de la tarea');

    const actions = document.createElement('div');
    actions.className = 'task-item__edit-actions';

    const saveButton = document.createElement('button');
    saveButton.type = 'submit';
    saveButton.className = 'btn btn--primary';
    saveButton.textContent = 'Guardar';

    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.className = 'btn btn--secondary';
    cancelButton.textContent = 'Cancelar';
    cancelButton.addEventListener('click', cancelEditing);

    actions.appendChild(saveButton);
    actions.appendChild(cancelButton);

    form.appendChild(titleInput);
    form.appendChild(descriptionInput);
    form.appendChild(actions);

    return form;
  }

  function render() {
    const filtered = getFilteredTasks();

    elements.list.innerHTML = '';

    filtered.forEach((task) => {
      elements.list.appendChild(createTaskElement(task));
    });

    elements.count.textContent = formatCount(filtered.length);
    elements.emptyState.hidden = filtered.length > 0;

    elements.filterButtons.forEach((button) => {
      button.classList.toggle('is-active', button.dataset.filter === currentFilter);
    });
  }

  function addTask(title, description) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newTask = {
      id: generateId(),
      title: trimmedTitle,
      description: description.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    tasks.unshift(newTask);
    saveTasks();
    render();
  }

  function toggleTask(id) {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasks();
    render();
  }

  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    if (editingTaskId === id) {
      editingTaskId = null;
    }
    saveTasks();
    render();
  }

  function startEditing(id) {
    editingTaskId = id;
    render();
  }

  function cancelEditing() {
    editingTaskId = null;
    render();
  }

  function updateTask(id, title, description) {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    tasks = tasks.map((task) =>
      task.id === id
        ? { ...task, title: trimmedTitle, description: description.trim() }
        : task
    );
    editingTaskId = null;
    saveTasks();
    render();
  }

  function handleFormSubmit(event) {
    event.preventDefault();
    addTask(elements.titleInput.value, elements.descriptionInput.value);
    elements.form.reset();
    elements.titleInput.focus();
  }

  function handleEditSubmit(event, id) {
    event.preventDefault();
    const form = event.target;
    const title = form.elements.title.value;
    const description = form.elements.description.value;
    updateTask(id, title, description);
  }

  function handleFilterClick(event) {
    const filter = event.target.dataset.filter;
    if (!filter || filter === currentFilter) return;
    currentFilter = filter;
    render();
  }

  function init() {
    tasks = loadTasks();

    elements.form.addEventListener('submit', handleFormSubmit);

    elements.filterButtons.forEach((button) => {
      button.addEventListener('click', handleFilterClick);
    });

    render();
  }

  init();
})();
