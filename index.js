let items = [
    "Сделать проектную работу",
    "Полить цветы",
    "Пройти туториал по Реакту",
    "Сделать фронт для своего проекта",
    "Прогуляться по улице в солнечный день",
    "Помыть посуду",
];

const listElement = document.querySelector(".to-do__list");
const formElement = document.querySelector(".to-do__form");
const inputElement = document.querySelector(".to-do__input");

function loadTasks() {
    if (localStorage.getItem("tasks")) {
        return JSON.parse(localStorage.getItem("tasks"));
    }
    return items
}

function createItem(item) {
    const template = document.getElementById("to-do__item-template");
    const clone = template.content.querySelector(".to-do__item").cloneNode(true);
    const textElement = clone.querySelector(".to-do__item-text");
    textElement.textContent = item;
    const deleteButton = clone.querySelector(".to-do__item-button_type_delete");
    const duplicateButton = clone.querySelector(".to-do__item-button_type_duplicate");
    const editButton = clone.querySelector(".to-do__item-button_type_edit");

    editButton.addEventListener("click", (event) => {
        textElement.setAttribute("contenteditable", true);
        textElement.focus()
    })
    textElement.addEventListener("blur", (event) => {
        textElement.setAttribute('contenteditable', false)
        saveTasks(getTasksFromDOM())
    })

    deleteButton.addEventListener("click", (event) => {
        clone.remove();
        const items = getTasksFromDOM()
        saveTasks(items)
    })
    duplicateButton.addEventListener("click", (event) => {
        const itemName = textElement.textContent;
        const newItem = createItem(itemName);
        listElement.prepend(newItem);
        const items = getTasksFromDOM()
        saveTasks(items)
    })
    return clone;

}

function getTasksFromDOM() {
    const itemsNamesElements = document.querySelectorAll(".to-do__item-text");
    let tasks = []
    itemsNamesElements.forEach(itemName => {
        tasks.push(itemName.textContent);
    })
    return tasks;
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

items = loadTasks()
items.forEach(item => {
    const el = createItem(item)
    listElement.append(el)
});

formElement.addEventListener("submit", (event) => {
    event.preventDefault()
    const text = inputElement.value;
    const el = createItem(text)
    listElement.prepend(el)
    items = getTasksFromDOM()
    saveTasks(items)
    formElement.reset()
});

