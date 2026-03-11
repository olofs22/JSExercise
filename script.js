const todoInput = document.querySelector('#todoInput');
const todo = document.querySelector('#todo');
const moodSelect = document.querySelector('#moodSelect');
const card = document.querySelector('#card');
const avatar = document.querySelector('#avatar');
const moodText = document.querySelector('#moodText');
const avatarBtn = document.querySelector('#avatarBtn')
const avatars = ['🐱', '🐶', '🦊', '🐸', '🦄', '🐼', '🦁', '🐯'];
const filterSelect = document.querySelector('#filterSelect');

todoInput.addEventListener('input', function(event){

const typedTodo = event.target.value;

todo.textContent = typedTodo;
})

moodSelect.addEventListener('change', function(event){
    const chosenMood = event.target.value;

    card.classList.remove('mood-happy', 'mood-focused', 'mood-tired');

    if(chosenMood !== ''){
        card.classList.add('mood-' + chosenMood);

    moodText.textContent = chosenMood;
    } else {
    moodText.textContent = 'No mood chosen'
}
})

avatarBtn.addEventListener('click', function(){
const randomIndex = Math.floor(Math.random()*avatars.length);
avatar.textContent = avatars[randomIndex];
})

const addBtn = document.querySelector('#addBtn');
const todoList = document.querySelector('#todoList');
const stats = document.querySelector('#stats');

let todos = [];
let nextId = 1;

const saved = localStorage.getItem('todos');

if(saved){
    todos = JSON.parse(saved);

    nextId = Math.max(...todos.map(t => t.id)) + 1;
}

function addTodo(){
    const text = todoInput.value.trim();

    if(text === '') return;

    todos.push({
        id: nextId,
        text: text,
        done: false,
    });

    nextId++;
    todoInput.value ='';
    saveTodos();
    render();
}
addBtn.addEventListener('click', addTodo);

todoInput.addEventListener('keydown', function(event){
    if(event.key === 'Enter') addTodo();
})

function render(){
    const filter = filterSelect.value;

    const visible = todos.filter(function(todo){
        if (filter === 'active') return todo.done === false;
        if (filter === 'done') return todo.done === true;
        return true;
    });
    todoList.textContent = '';

    visible.forEach(function(todo){
        const li = document.createElement('li');
        li.dataset.id = todo.id;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.done;

        const span = document.createElement('span');
        span.textContent = todo.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.dataset.action = 'delete';

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        todoList.appendChild(li);
    });

    updateStats();
}

todoList.addEventListener('click', function(event){

    const target = event.target;
    const li = target.closest('li');
    if(!li) return;

    const id = Number(li.dataset.id);

    if(target.type === 'checkbox'){
        const todo = todos.find(t => t.id === id);
        todo.done = target.checked;
        saveTodos();
        render();
    }

    if(target.dataset.action === 'delete'){
        todos = todos.filter(t => t.id !== id);
        saveTodos();
        render();
    }


});

filterSelect.addEventListener('change', render);

function updateStats(){
    const total = todos.length;
    const done = todos.filter(t => t.done).length;
    stats.textContent = 'Total: ' + total + '| Done' + done;
}

function saveTodos(){
    localStorage.setItem('todos', JSON.stringify(todos));
}

render();