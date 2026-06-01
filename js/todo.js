var tasks = [];

function loadTasks() {
  var saved = localStorage.getItem('vrtodo_tasks');
  if (saved) {
    tasks = JSON.parse(saved);
  }
}

function saveTasks() {
  localStorage.setItem('vrtodo_tasks', JSON.stringify(tasks));
}

function addTask(text, category) {
  var task = {
    id: Date.now(),
    text: text,
    category: category,
    done: false
  };
  tasks.push(task);
  saveTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(function(t) { return t.id !== id; });
  saveTasks();
}

function toggleTask(id) {
  var t = tasks.find(function(t) { return t.id === id; });
  if (t) { t.done = !t.done; saveTasks(); }
}

function editTask(id) {
  var task = tasks.find(function(t) {
    return t.id === id;
  });
  if (!task) return;
  var newText = prompt('Taak bewerken:', task.text);

  if (newText && newText.trim() !== '') {
    task.text = newText.trim();
    saveTasks();
  }
}

function getFilteredTasks(category, filter) {
  var result = category === 'all' ? tasks : tasks.filter(function(t) { return t.category === category; });

  if (filter === 'active')    return result.filter(function(t) { return !t.done; });
  if (filter === 'completed') return result.filter(function(t) { return t.done; });
  return result;
}

function getCounts() {
  return tasks.reduce(function(acc, t) {
    acc.all++;
    acc[t.category] = (acc[t.category] || 0) + 1;
    return acc;
  }, { all: 0, work: 0, study: 0, gaming: 0, personal: 0, fitness: 0 });
}
