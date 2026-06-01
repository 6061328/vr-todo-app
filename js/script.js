var currentCategory = 'all';
var currentFilter   = 'all';

// Vernieuw de takenlijst en tellingen
function refresh() {
  var filtered = getFilteredTasks(currentCategory, currentFilter);
  renderTasks(filtered);
  updateCounts(getCounts());
}

// Start de applicatie
function init() {
  loadTasks();
  refresh();

  // -- Taak toevoegen formulier --
  document.getElementById('taskForm').addEventListener('submit', function(e) {
    e.preventDefault();

    var input = document.getElementById('taskInput');
    var text = input.value.trim();
    if (!text) return;

    var category = document.getElementById('catSelect').value;
    addTask(text, category);
    input.value = '';
    refresh();
  });

  function setActive(selector, clicked) {
    document.querySelectorAll(selector).forEach(function(b) { b.classList.remove('active'); });
    clicked.classList.add('active');
  }

  // -- Categorie knoppen (zijbalk) --
  document.querySelectorAll('.cat-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      currentCategory = this.dataset.cat;
      setActive('.cat-btn', this);
      refresh();
    });
  });

  // -- Filter knoppen --
  document.querySelectorAll('.filter-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      currentFilter = this.dataset.filter;
      setActive('.filter-btn', this);
      refresh();
    });
  });

  // -- Takenlijst acties via event delegatie --
  document.getElementById('taskList').addEventListener('click', function(e) {
    var btn = e.target.closest('[data-action]');
    if (!btn) return;

    var card = btn.closest('.task-card');
    if (!card) return;

    var id = parseInt(card.dataset.id, 10);

    if (btn.dataset.action === 'toggle') {
      toggleTask(id);
      refresh();
    }

    if (btn.dataset.action === 'edit') {
      editTask(id);
      refresh();
    }

    if (btn.dataset.action === 'delete') {
      deleteTask(id);
      refresh();
    }
  });

  // -- Mobiel hamburgermenu --
  document.getElementById('menuBtn').addEventListener('click', function() {
    var sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
  });
}

document.addEventListener('DOMContentLoaded', init);
