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
        this.todoAppItem = new TodoApp();
        this.todoTemplateItem = new TodoTemplate();
        this.switchBtn = document.querySelector('[data-switch-todo-mode]')
        this.clickEventForSwitchBtn()
    }

    clickEventForSwitchBtn() {
        this.switchBtn.addEventListener('click',() => this.switchBackgroundColor())
    }
    switchBackgroundColor () {
        this.switchBtn.classList.toggle("header__content-switch-btn-on");   
        this.todoAppItem.todoContainer.classList.toggle('light-style')
        this.todoAppItem.todoBtn.classList.toggle('light-style');
        this.todoAppItem.todoInput.classList.toggle('light-style')
        this.todoAppItem.todoSearch.classList.toggle('light-style')
        document.body.classList.toggle('body-black');

    }
}
class TodoTemplate {
    constructor(eventForCheckBox,eventForRemoveBtn) {
        this.todoTemplate = document.querySelector('[data-todo-template]')
        this.todoElement = document.importNode(this.todoTemplate.content, true)
        this.checkbox = this.todoElement.querySelector('[data-todo-checkbox');
        this.todoText = this.todoElement.querySelector('[data-todo-text]');
        this.todoDate = this.todoElement.querySelector('[data-todo-date]');
        this.removeTodoBtn = this.todoElement.querySelector('[data-remove-todo-btn]');
        this.logicForCheckBox = eventForCheckBox;
        this.logicForRemoveBtn = eventForRemoveBtn;
        this.bindEvents()
    }
    
    addContentForTemplate(todo) {
        this.todoItem = todo;
        this.checkbox.checked = todo.completed;
        this.todoText.textContent = todo.text;
        this.todoDate.textContent = todo.date;
        this.removeTodoBtn.disabled = !todo.completed;
    }

    bindEvents(){
        this.checkbox.addEventListener('change', () => {
            this.logicForCheckBox(this.todoItem)
        })

        this.removeTodoBtn.addEventListener('click', () => {
            this.logicForRemoveBtn(this.todoItem)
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
            this.checkMethod(searchValue)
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
            const template = new TodoTemplate(this.logicForCheckBox.bind(this),this.logicForRemoveBtn.bind(this))
            template.addContentForTemplate(todo)
            this.todoContainer.append(template.todoElement);
        })
    }

    logicForCheckBox(todoItem) {
        this.todoList = this.todoList.map((t) => {
                if(t.id === todoItem.id ) {
                    t.completed = !t.completed
                }
                return t
            })
        this.todoStorage.setItem(this.todoList)
        this.checkMethod(this.todoSearch.value)
    }

    logicForRemoveBtn(todoItem) {
        this.todoList = this.todoList.filter((t) => {
                if(t.id !== todoItem.id ) {
                    return t
                }
            })
        this.todoStorage.setItem(this.todoList)
        this.checkMethod(this.todoSearch.value)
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
        
        filterTodoList.forEach((todo) => {
            const template = new TodoTemplate(this.logicForCheckBox.bind(this),this.logicForRemoveBtn.bind(this))
            template.addContentForTemplate(todo)
            this.todoContainer.append(template.todoElement);
        });
    }

    checkMethod(searchValue) {
        if(this.todoSearch.value.trim()){
            this.filterListAndRender(searchValue.trim())
        } else {
            this.render()
        }
    }
}

new SwitchClass()
new TodoApp()