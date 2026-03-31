//tableau pour stocker les tâches
        let taskList = [];
        let task = document.getElementById("addTaskInput");
        let btnAdd = document.getElementById("btnAdd");

        //stockage des tâches dans le local storage
        function saveTasks() {
            localStorage.setItem("maListe", JSON.stringify(taskList));
        }
        
        //fonction pour ajouter une tâche
        btnAdd.addEventListener("click", function(){
            let toDo = task.value ; //récupérer la valeur de l'input
            taskList.push(toDo);
            console.log(taskList);

            task.value = ""; //vider l'input après l'ajout

            let date = new Date();//recuperer la date et l'heure d'ajout de la tâche
            let dateStr = date.toLocaleDateString() + " à " + date.toLocaleTimeString();        
            let taskItem = document.createElement("li");
            taskItem.className = "list-group-item d-flex justify-content-between"; //ajouter les classes bootstrap pour le style
            taskItem.innerHTML = ` 
                <div>
                    <div>
                        <input class="form-check-input me-2" type="checkbox">
                        ${toDo}
                    </div> 
                        <small class="text-muted">Ajouté le : ${dateStr}</small>
                </div> 
                <div>
                    <a class="btn btn-primary" type="button">Modifier</a>
                    <a class="btn btn-danger" type="button" id="deleteBtn">Supprimer</a>
                </div>    
                `; //ajouter le contenu de la tâche et les boutons d'action
            document.getElementById("listeTaches").appendChild(taskItem);
        });
        //fonction pour supprimer une tâche
        document.getElementById("listeTaches").addEventListener("click", function(e){
            if(e.target.classList.contains("btn-danger")){
                e.target.parentElement.parentElement.remove();
                saveTasks();
            }
        });