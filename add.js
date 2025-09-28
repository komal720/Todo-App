document.addEventListener("DOMContentLoaded", ()=>{
const storedTasks = JSON.parse(localStorage.getItem('tasks'))


  if(storedTasks){
    storedTasks.forEach((task)=> tasks.push(task))
    updateTasksList()
    updateStats();
  }
})



let tasks = [];
const saveTask = ()=> {
    localStorage.setItem('Item', JSON.stringify(tasks))
}
const addTask = () => {
    const taskInput = document.getElementById('taskInput');
    const text = taskInput.value.trim();

    if (text) {
        tasks.push({ text: text, complete: false });
        updateTasksList();
        taskInput.value = "";
        updateStats();
        saveTask()
    }
};
const toggleTaskComplete = (index) => {
    tasks[index].complete = !tasks[index].complete;
    updateTasksList();
     updateStats();
     saveTask()
     
};
const deleteTask =(index) => {
    tasks.splice(index , 1);
    updateTasksList();
     updateStats();
     saveTask()

};
const editTask =(index)=> {
    const taskInput = document.getElementById('taskInput')
    taskInput.value = tasks[index].text

    tasks.splice(index,1)
    updateTasksList();
     updateStats();
     saveTask()

};
const updateStats = () => {
    const completeTasks = tasks.filter(task => task.complete).length;
    const totalTasks = tasks.length || 1; // to prevent division by zero
    const progress = (completeTasks / totalTasks) * 100;

    const progressBar = document.getElementById('progress');
    progressBar.style.width = `${progress}%`;

    // Add animation class only if some tasks are completed
    if (completeTasks > 0) {
        progressBar.classList.add('animate-progress');
    } else {
        progressBar.classList.remove('animate-progress');
    }

    document.getElementById('number').innerText = `${completeTasks}/${totalTasks}`;
};



const updateTasksList = () => {
    const taskList = document.querySelector('.task-list');
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const listItem = document.createElement('li');

        listItem.innerHTML = `
            <div class="taskItem">
                <div class="task ${task.complete ? 'completed' : ''}">
                    <input type="checkbox" class="checkbox" ${task.complete ? 'checked' : ''} />
                    <p>${task.text}</p>
                </div>
                <div class="icons">
                    <img src="./edit.png" onclick="editTask(${index})"/>
                    <img src="./bin.png" onclick="deleteTask(${index})"/>
                </div>
            </div>
        `;

        listItem.querySelector('.checkbox').addEventListener('change', () => toggleTaskComplete(index));
        taskList.append(listItem);
    });
};




document.getElementById('newTask').addEventListener('click', function(e){
    e.preventDefault();
    addTask();
});
