//tableau pour stocker les tâches
        let taskList = [];
        let task = document.getElementById("addTaskInput");
        let btnAdd = document.getElementById("btnAdd");

        //fonction pour ajouter une tâche
        btnAdd.addEventListener("click", function(){
            let toDo = task.value ; //récupérer la valeur de l'input
            taskList.push(toDo);
            console.log(taskList);  
        });