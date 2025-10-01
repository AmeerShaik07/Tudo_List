const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const progressFill = document.getElementById('progressFill');
const progressCount = document.getElementById('progressCount');

let totalTasks = 0;
let completedTasks = 0;

function updateProgress() {
  const percent = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;
  progressFill.style.width = `${percent}%`;
  progressCount.textContent = `${completedTasks} / ${totalTasks}`;
}

addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');
  li.className = 'list-group-item';

  const taskRow = document.createElement('div');
  taskRow.className = 'task-row';

  const taskLeft = document.createElement('div');
  taskLeft.className = 'task-left';

  const radio = document.createElement('input');
  radio.type = 'radio';
  radio.name = 'taskStatus';

  const label = document.createElement('label');
  label.textContent = taskText;

  const tickBtn = document.createElement('button');
  tickBtn.className = 'icon-btn tick bi bi-check-circle-fill';
  tickBtn.style.display = 'none';

  radio.addEventListener('click', () => {
    label.classList.add('completed');
    tickBtn.style.display = 'inline';
    completedTasks++;
    updateProgress();
  });

  taskLeft.appendChild(radio);
  taskLeft.appendChild(label);
  taskLeft.appendChild(tickBtn);

  const editBtn = document.createElement('button');
  editBtn.className = 'icon-btn edit bi bi-pencil-fill';
  editBtn.addEventListener('click', () => {
    const newText = prompt('Edit your task:', label.textContent);
    if (newText !== null) label.textContent = newText;
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'icon-btn delete bi bi-trash-fill';
  deleteBtn.addEventListener('click', () => {
    if (radio.checked) completedTasks--;
    totalTasks--;
    taskList.removeChild(li);
    updateProgress();
  });

  const iconGroup = document.createElement('div');
  iconGroup.appendChild(editBtn);
  iconGroup.appendChild(deleteBtn);

  taskRow.appendChild(taskLeft);
  taskRow.appendChild(iconGroup);
  li.appendChild(taskRow);
  taskList.appendChild(li);

  totalTasks++;
  updateProgress();
  taskInput.value = '';
});