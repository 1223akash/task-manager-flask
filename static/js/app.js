async function loadTasks(){

    let res = await fetch("/tasks");
    let tasks = await res.json();

    let list = document.getElementById("taskList");
    let emptyMessage = document.getElementById("emptyMessage");

    list.innerHTML = "";

    if(tasks.length === 0){
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    tasks.forEach((task)=>{

        let li = document.createElement("li");

        let title = document.createElement("span");
        title.innerText = task.title;

        if(task.done){
            title.classList.add("done");
        }

        let actions = document.createElement("div");

        let complete = document.createElement("span");
        complete.innerText = "✔";
        complete.className = "complete";
        complete.onclick = ()=>completeTask(task.id);

        let del = document.createElement("span");
        del.innerText = "✖";
        del.className = "delete";
        del.onclick = ()=>deleteTask(task.id);

        actions.appendChild(complete);
        actions.appendChild(del);

        li.appendChild(title);
        li.appendChild(actions);

        list.appendChild(li);

    });

}


async function addTask(){

    let input = document.getElementById("taskInput");
    let title = input.value.trim();

    if(!title) return;

    await fetch("/add",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({title})
    });

    input.value = "";

    loadTasks();

}


async function completeTask(id){

    await fetch(`/complete/${id}`,{
        method:"PUT"
    });

    loadTasks();

}


async function deleteTask(id){

    await fetch(`/delete/${id}`,{
        method:"DELETE"
    });

    loadTasks();

}


loadTasks();
