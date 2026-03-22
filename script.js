const taskContainer = document.getElementById("task-container")
const taskInput = document.getElementById("task-input")

function addTask(){
    const taskText=taskInput.value.trim();
    if(taskText==="")
    {
        alert("Please enter the task");
        return;
    }
    const li = document.createElement('li');
    li.innerHTML=`
    <span>${taskText}</span>
    <button class="delete-btn" onclick="this.parentElement.remove()">X</button>`;
    taskContainer.appendChild(li);
    taskInput.value = "";
}