const input = document.getElementById("todoInput");
function saveTodos() {
    const items = [];

    document.querySelectorAll("#todoList li").forEach(li => {
        items.push({
            text: li.firstChild.textContent,
            done: li.classList.contains("done")
        });
    });

    localStorage.setItem("todos", JSON.stringify(items));
}

function loadTodos() {
    const data = JSON.parse(localStorage.getItem("todos")) || [];

    data.forEach(item => {
        createTodoElement(item.text, item.done);
    });

    updateCounter();
}

function createTodoElement(text, done = false) {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);

    setTimeout(() => {
        li.classList.add("show");
    })

    if (done) {
        li.classList.add("done");
    }

    li.addEventListener("click", () => {
        li.classList.toggle("done");
        saveTodos();
});

    const delBtn = document.createElement("button");
    delBtn.textContent = "Törlés";
    delBtn.classList.add("delete-btn");

    delBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        li.classList.add("hide");

        setTimeout(() => {
            li.remove();
            updateCounter();
            saveTodos();
        }, 300);
    });

    li.appendChild(delBtn);
    list.appendChild(li);
}


input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTodo();
    }
})
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("todoList");

addBtn.addEventListener("click", addTodo);

function addTodo() {
    const text = input.value.trim();

    if (text === "") {
        alert("Írj be egy feladatot!");
        return;
    }

    createTodoElement(text);
    input.value = "";

    updateCounter();
    saveTodos();
}

function updateCounter() {
    const count = document.querySelectorAll("#todoList li").length;
        document.getElementById("counter").textContent = "Összes feladat: " + count;
    }

loadTodos();

const themeToggle = document.getElementById("themeToggle");

function loadTheme() {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add("dark");
        themeToggle.textContent = "☀️ Világos mód";
    }
}

loadTheme();

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Mentjük a választást
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️ Világos mód";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Sötét mód";
    }
});

const filterButtons = document.querySelectorAll("#filters button");
let currentFilter = "all";

filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;

        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        applyFilter()
    });
});

function applyFilter() {
    document.querySelectorAll("#todoList li").forEach(li => {
        const isDone = li.classList.contains("done");

        if (currentFilter === "all") {
            li.classList.remove("filtered-out");
        } else if (currentFilter === "active") {
            li.classList.toggle("filtered-out", isDone);
        } else if (currentFilter === "completed") {
            li.classList.toggle("filtered-out", !isDone);
        }
    });
}



