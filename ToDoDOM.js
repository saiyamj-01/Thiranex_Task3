let input = document.querySelector("input");
let button = document.querySelector("button");
let ul = document.querySelector("ul");

let tasks = [];

loadTasks();

button.addEventListener("click", function(){
    let task = input.value.trim();
    if(task == ""){
        return;
    }
    console.log("Task Added!!");
    let taskObj = {text: task,completed: false};

    tasks.push(taskObj);

    saveTasks();

    createTask(taskObj);

    input.value = "";
});

input.addEventListener("keypress",function(event){
    if(event.key == "Enter"){
        button.click();
    }
});

function createTask(task){
    let li = document.createElement("li");

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.classList.add("check");
    checkbox.checked = task.completed;

    let span = document.createElement("span");
    
    span.innerText = task.text;

    let editBtn = document.createElement("button");

    editBtn.innerText = "Edit";
    editBtn.classList.add("edit");

    let db = document.createElement("button");

    db.innerText = "Delete";
    db.classList.add("delete");

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(db);

    ul.appendChild(li);
}

ul.addEventListener("click",function(event){
    let paritem = event.target.parentElement;
    let taskText = paritem.querySelector("span").innerText;
    let taskIndex = tasks.findIndex(
        task => task.text == taskText
    );

    if(event.target.classList.contains("delete")){
        tasks.splice(taskIndex,1);

        saveTasks();

        paritem.remove();

        console.log("Task Deleted!!");
    }

    if(event.target.classList.contains("edit")){
        let updatedTask = prompt(
            "Enter Updated Task",
            taskText
        );

        if(updatedTask){
            tasks[taskIndex].text = updatedTask;

            saveTasks();

            paritem.querySelector("span").innerText = updatedTask;
        }
    }
});

ul.addEventListener("change",function(event){
    if(event.target.classList.contains("check")){
        let paritem = event.target.parentElement;

        let taskText = paritem.querySelector("span").innerText;

        let taskIndex = tasks.findIndex(
            task => task.text == taskText
        );

        tasks[taskIndex].completed =
        event.target.checked;

        saveTasks();
    }
});

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function loadTasks(){
    let savedTasks = JSON.parse(
        localStorage.getItem("tasks")
    );

    if(savedTasks){
        tasks = savedTasks;

        tasks.forEach(function(task){
            createTask(task);
        });
    }
}

document.querySelector("#all")
.addEventListener("click",function(){
    showTasks("all");
});

document.querySelector("#active")
.addEventListener("click",function(){
    showTasks("active");
});

document.querySelector("#completed")
.addEventListener("click",function(){
    showTasks("completed");
});

function showTasks(filter){
    ul.innerHTML = "";

    let filteredTasks = [];

    if(filter == "all"){
        filteredTasks = tasks;
    }

    else if(filter == "active"){
        filteredTasks = tasks.filter(
            task => !task.completed
        );
    }

    else{
        filteredTasks = tasks.filter(
            task => task.completed
        );
    }

    filteredTasks.forEach(function(task){
        createTask(task);
    });
}