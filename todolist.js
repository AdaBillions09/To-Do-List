const addButton = document.getElementById('add-task');
const inputField = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

let toDos = [];

function createTask(task) {
const li = document.createElement('li');
li.innerHTML = `<span>${task}</span>
<button className="delete">❌</button>
<button className="done">✔️</button>`;
todoList.appendChild(li);
li.querySelector('.done').addEventListener('click', () => {
    li.classList.toggle('done');
});

li.querySelector('.delete').addEventListener('click', () => {
    todoList.removeChild(li);
});
}

addButton.addEventListener('click', () => {
    const task = inputField.value.trim();
    toDos.push({item: task, completed: false})
    if (task !== "") { 
        inputField.value = "";
        createTask(task);
    }
});
let username = 'ADAEZE'
function greet(username) { 
    return 'good morning'
    
}
greet()