let lists = [];
let activeIndex = 0;
let isFavoriteView = false;

/* =====================
   LOAD DATA DARI SERVER
   ===================== */
async function loadFromServer() {
  const res = await fetch("/api/todos");
  const todos = await res.json();

  lists = [];

  todos.forEach(todo => {
    let list = lists.find(l => l.title === todo.folder);
    if (!list) {
      list = { title: todo.folder, tasks: [] };
      lists.push(list);
    }
    list.tasks.push(todo);
  });

  if (lists.length === 0) {
    lists.push({ title: "Contoh", tasks: [] });
  }

  activeIndex = 0;
  render();
}

/* =====================
   RENDER TAB
   ===================== */
function renderTabs() {
  const tabBar = document.querySelector(".tabs");
  tabBar.innerHTML = "";

  lists.forEach((list, index) => {
    const btn = document.createElement("button");
    btn.className = "tab" + (!isFavoriteView && index === activeIndex ? " active" : "");
    btn.textContent = "📂 " + list.title;
    btn.onclick = () => {
      activeIndex = index;
      isFavoriteView = false;
      render();
    };
    tabBar.appendChild(btn);
  });

  const fav = document.createElement("button");
  fav.className = "tab" + (isFavoriteView ? " active" : "");
  fav.textContent = "⭐ Favorit";
  fav.onclick = () => {
    isFavoriteView = true;
    render();
  };
  tabBar.appendChild(fav);

  const add = document.createElement("button");
  add.className = "tab";
  add.textContent = "➕ Daftar Baru";
  add.onclick = addList;
  tabBar.appendChild(add);
}

/* =====================
   RENDER TASK
   ===================== */
function renderTasks() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  if (isFavoriteView) {
    let found = false;
    lists.forEach(group => {
      group.tasks.forEach(task => {
        if (task.fav) {
          found = true;
          const li = document.createElement("li");
          li.textContent = `⭐ [${group.title}] ${task.text}`;
          list.appendChild(li);
        }
      });
    });

    if (!found) {
      list.innerHTML = "<li style='justify-content:center'>(Belum ada favorit)</li>";
    }
    return;
  }

  const tasks = lists[activeIndex].tasks;
  if (tasks.length === 0) {
    list.innerHTML = "<li style='justify-content:center'>(Belum ada tugas)</li>";
    return;
  }

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${task.text}</span>`;
    list.appendChild(li);
  });
}

/* =====================
   TAMBAH TODO → API
   ===================== */
async function addTodo() {
  if (isFavoriteView) return;

  const input = document.getElementById("taskInput");
  if (!input.value.trim()) return;

  await fetch("/api/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: input.value.trim(),
      folder: lists[activeIndex].title
    })
  });

  input.value = "";
  loadFromServer();
}

/* =====================
   TAMBAH LIST (FRONTEND)
   ===================== */
function addList() {
  const name = prompt("Nama sub judul baru:");
  if (!name || !name.trim()) return;

  lists.push({
    title: name.trim(),
    tasks: []
  });

  activeIndex = lists.length - 1;
  isFavoriteView = false;
  render();
}

/* =====================
   RENDER
   ===================== */
function render() {
  renderTabs();
  renderTasks();

  const addTask = document.querySelector(".add-task");
  addTask.style.display = isFavoriteView ? "none" : "flex";
}

/* =====================
   LOAD AWAL
   ===================== */
loadFromServer();
