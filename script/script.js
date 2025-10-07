class TodoApp {
    constructor() {
        this.todoList = [];
        this.todoInput = document.querySelector('[data-add-todo-input]');
        this.todoContainer = document.querySelector('[data-todo-container]');
        this.todoBtn = document.querySelector('[data-add-todo-btn]');
        this.todoSearch = document.querySelector('[data-search-todo-input]');
        console.log(this.todoBtn, this.todoContainer,this.todoInput,this.todoSearch)
    }

    bindEvents() {
        this.todoInput.addEventListener('keypress', (e) => {
            if(e.key === 'Enter' && this.todoInput.value.trim())
                this.todoInput.value = '';
        })
    }
}

new TodoApp()