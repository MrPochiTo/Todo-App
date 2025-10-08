import {getDateRepresente } from "./utils.js";


class LocalStorage{
    #keyName;
    constructor(keyName) {
        this.#keyName = keyName;
    }

    getItem() {
        const items = localStorage.getItem(this.#keyName)
        return items ? JSON.parse(items) : [];
    }

    setItem(itemsList) {
        localStorage.setItem(this.#keyName, JSON.stringify(itemsList))
    }
}
class SwitchClass {

    constructor() {
        this.switchBtn = document.querySelector('[data-switch-todo-mode]')
        this.clickEventForSwitchBtn()
    }

    clickEventForSwitchBtn() {
        this.switchBtn.addEventListener('click',() => this.switchBackgroundColor())
    }
    switchBackgroundColor () {
        this.switchBtn.classList.toggle("header__content-switch-btn-on");
        document.body.classList.toggle('body-black');
    }
}
class TodoTemplate {
    constructor(todo, renderFunc) {
        this.todoStorage = new LocalStorage('todos');
        this.todoList = this.todoStorage.getItem();
        this.todoItem = todo;
        this.todoTemplate = document.querySelector('[data-todo-template]')
        this.todoElement = document.importNode(this.todoTemplate.content, true)
        this.checkbox = this.todoElement.querySelector('[data-todo-checkbox');
        this.checkbox.checked = todo.completed;
        this.todoText = this.todoElement.querySelector('[data-todo-text]');
        this.todoText.textContent = todo.text;
        this.todoDate = this.todoElement.querySelector('[data-todo-date]');
        this.todoDate.textContent = todo.date;
        this.removeTodoBtn = this.todoElement.querySelector('[remove-todo-btn]');
        this.removeTodoBtn.disabled = !todo.completed;
        this.render = renderFunc;
        this.bindEvents()
    }

    bindEvents() {
        this.checkbox.addEventListener('change', (e) => {
            this.todoList = this.todoList.map((t) => {
                if(t.id === this.todoItem.id ) {
                    t.completed = e.target.checked
                }
                return t
            })
            this.todoStorage.setItem(this.todoList)
            this.render()
        })

        this.removeTodoBtn.addEventListener('click', (e) => {
            this.todoList = this.todoList.filter((t) => {
                if(t.id !== this.todoItem.id ) {
                    return t
                }
            })
            this.todoStorage.setItem(this.todoList)
            this.render()
        })
    }
}
class Item {
    constructor(id,text,date) {
        this.id = id;
        this.text = text;
        this.date = date;
    }
}

class TodoItem extends Item {
    constructor(id,text,date,completed) {
        super(id,text,date);
        this.completed = completed;
    }
}
class TodoApp {
    todoList = [];
    constructor() {
        this.todoStorage = new LocalStorage('todos');
        this.todoInput = document.querySelector('[data-add-todo-input]');
        this.todoContainer = document.querySelector('[data-todo-container]');
        this.todoBtn = document.querySelector('[data-add-todo-btn]');
        this.todoSearch = document.querySelector('[data-search-todo-input]');
        this.bindEvents()
        this.render()
    }

    addTodo(text) {
        const newTodo = new TodoItem( Date.now(), text,getDateRepresente(new Date()), false);
        this.todoList.unshift(newTodo)
        this.todoStorage.setItem(this.todoList)
        this.render()
    }

    bindEvents() {
        this.todoInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter' && this.todoInput.value.trim()) {
                this.addTodo(this.todoInput.value)
                this.todoInput.value = '';
            }                
        })

        this.todoSearch.addEventListener('input', (e) => {
            const searchValue = e.target.value.toLowerCase();
            this.filterListAndRender(searchValue)
    })
        this.todoBtn.addEventListener('click', () => {
            this.addTodo(this.todoInput.value)
            this.todoInput.value = '';
        })
    }

    render() {
        this.todoContainer.innerHTML = ''
        this.todoList = this.todoStorage.getItem();
        this.todoList.forEach(todo => {
            const template = new TodoTemplate(todo,this.render.bind(this))
            this.todoContainer.append(template.todoElement);
        })
    }

    filterListAndRender(searchValue) {
        const filterTodoList = this.todoList.filter((t) => t.text.toLowerCase().includes(searchValue))
        this.renderFilterTodos(filterTodoList)
    }

    renderFilterTodos(filterTodoList) {
    this.todoContainer.innerHTML = '';

    if(filterTodoList.length === 0) {
        this.todoContainer.innerHTML = "<h3>Задачи не найдены</h3>"
        return;
    }

    filterTodoList.forEach((todo,i) => {
        const template = new TodoTemplate(todo,this.render.bind(this))
        this.todoContainer.append(template.todoElement);
    });
}

}

new SwitchClass()
new TodoApp()