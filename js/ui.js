var CATEGORY_LABELS = {
  work:     '💼 Werk',
  study:    '📚 Studie',
  gaming:   '🎮 Games',
  personal: '🙋 Persoonlijk',
  fitness:  '🏋️ Fitness'
};

function renderTasks(filteredTasks) {
  var list = document.getElementById('taskList');
  var emptyMsg = document.getElementById('emptyMsg');

  list.innerHTML = '';

  if (filteredTasks.length === 0) {
    emptyMsg.classList.add('visible');
    return;
  }

  emptyMsg.classList.remove('visible');

  filteredTasks.forEach(function(task) {
    list.appendChild(buildTaskCard(task));
  });
}

function buildTaskCard(task) {
  var li = document.createElement('li');
  li.className = 'task-card' + (task.done ? ' done' : '');
  li.dataset.cat = task.category;
  li.dataset.id = task.id;

  // Selectievakje
  var check = document.createElement('button');
  check.className = 'task-check' + (task.done ? ' checked' : '');
  check.setAttribute('aria-label', 'Markeer als voltooid');
  check.dataset.action = 'toggle';
  if (task.done) check.textContent = '✓';

  // Taaknaam
  var text = document.createElement('span');
  text.className = 'task-text';
  text.textContent = task.text;

  // Categorie-label
  var badge = document.createElement('span');
  badge.className = 'task-badge';
  badge.textContent = CATEGORY_LABELS[task.category] || task.category;

  // Bewerken knop
  var edit = document.createElement('button');
  edit.className = 'edit-btn';
  edit.setAttribute('aria-label', 'Taak bewerken');
  edit.dataset.action = 'edit';
  edit.textContent = '✎';

  // Verwijderen knop
  var del = document.createElement('button');
  del.className = 'delete-btn';
  del.setAttribute('aria-label', 'Taak verwijderen');
  del.dataset.action = 'delete';
  del.textContent = '✕';

  li.appendChild(check);
  li.appendChild(text);
  li.appendChild(badge);
  li.appendChild(edit);
  li.appendChild(del);

  return li;
}

function updateCounts(counts) {
  Object.keys(counts).forEach(function(k) {
    document.getElementById('count-' + k).textContent = counts[k];
  });
}
