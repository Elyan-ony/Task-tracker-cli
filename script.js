
const taskPath = './tasks.json'//hold file path for task
const tasks = require(taskPath);

const fs = require('fs');//Using this module to write changes to file

//For user input
const ps = require('prompt-sync');
const prompt = ps();
let userInput;


//To track if user still wants be on
let userDone = false;
while(!userDone){
    userInput = prompt("").split(" ");
    let arrayOfUserWords = userInput.filter((item) => {return item !== ""});


//This will manage user input and act differently depending on what keyword the user uses
    switch(arrayOfUserWords[0].toLowerCase()){
        case "add":
            addTask(tasks, makeArraySentence(arrayOfUserWords, 1))
            fs.writeFileSync(taskPath, JSON.stringify(tasks, null, 2));
            console.log(tasks[tasks.length - 1]);
            break;

        case "update":
            if(Number.isFinite(+arrayOfUserWords[1])){
                updateTask(tasks, +arrayOfUserWords[1], makeArraySentence(arrayOfUserWords, 2));
            }else{
                console.log("Please make sure that the second word in your sentence is a number when using update");
            }

            fs.writeFileSync(taskPath, JSON.stringify(tasks, null, 2));
            console.log("Task has been updated. type list to view");
            console.log("-------------------------------")
            break;

        case "delete":
            if(Number.isFinite(+arrayOfUserWords[1])){
                deleteTask(tasks, +arrayOfUserWords[1]);
            }else{
                console.log("Please make sure that the second word in your sentence is a number when using delete");
            }

            fs.writeFileSync(taskPath, JSON.stringify(tasks, null, 2));
            break;
        
        case "mark-in-progress":
            if(Number.isFinite(+arrayOfUserWords[1])){
                markInProgress(tasks, +arrayOfUserWords[1]);
            }else{
                console.log("Please make sure that the second word in your sentence is a number when using mark in progress");
            }

            fs.writeFileSync(taskPath, JSON.stringify(tasks, null, 2));
            console.log("Task has been marked as in progress. Type list-in-progress to view.");
            console.log("-------------------------------")
            break;

        case "mark-done":
            if(Number.isFinite(+arrayOfUserWords[1])){
                markDone(tasks, +arrayOfUserWords[1]);
            }else{
                console.log("Please make sure that the second word in your sentence is a number when using mark in progress");
            }

            fs.writeFileSync(taskPath, JSON.stringify(tasks, null, 2));
            console.log("Task has been marked as done. Type list-done to view.")
            console.log("-------------------------------")
            break;
        case "list":
            console.log(list(tasks));
            break;
        case "list-done":
            console.log(listDone(tasks));
            break;
        case "list-todo":
            console.log(listTodo(tasks));
            break;
        case "list-in-progress":
            console.log(listInProgress(tasks));
            break;
        case "exit":
            userDone = true;
    }
}



//NECESSARY FUNCTIONS   :
/**
 *This function gets the array length.
 *it's purpose is to decide what the ID of a task will be 
 *because the ID will depend on it's position in the array
 */
function getTaskId(taskArray){
    return taskArray.length;
}

//Make sure task does not already exist in task list
function checkForTaskDuplicate(taskArray, taskDescription){
    if(taskArray.length >= 0){
        for(let item of taskArray){
            if(taskDescription === item.description){
                return true;
            }
        }
    }
    return false;
}

//This function allows user to add a task.
function addTask(taskArray, taskDescription ){
    if(!checkForTaskDuplicate(taskArray, taskDescription)){
        taskArray.push({
        "id" : getTaskId(tasks),
        "description" : taskDescription,
        "status" : "todo",
        "createdAt" : `${new Date().getFullYear()}/${new Date().getMonth() + 1}/${new Date().getDate()} | ${new Date().getHours()}:${new Date().getMinutes()}`,
        "updatedAt" : `Hasn't been updated`
        })
    }else{
        console.log("Task already exists.")
    }
}

//This function simply deletes a task using it's ID
function deleteTask(taskArray, taskID){
    for(let item of taskArray){
        if(item.id === taskID){
            taskArray.splice(taskArray.indexOf(item), 1)
        }
    }
}

//This function updates a task
function updateTask(taskArray, taskID, taskDescription){
    for(let item of taskArray){
        if(item.id === taskID){
            item.description = taskDescription;
            item.updatedAt = `${new Date().getFullYear()}/${new Date().getMonth() + 1}/${new Date().getDate()} | ${new Date().getHours()}:${new Date().getMinutes()}`
        }
    }
}

//This function marks a task as in progress
function markInProgress(taskArray, taskID){
    for(let item of taskArray){
        if(item.id === taskID){
            item.status = "in Progress";
        }
    }
}

//This function marks a task as done
function markDone(taskArray, taskID){
    for(let item of taskArray){
        if(item.id === taskID){
            item.status = "Done";
        }
    }
}

//This function lists all the tasks that user has
function list(taskArray){
    return taskArray;
}
//This function lists all tasks that are in progress
function listDone(taskArray){
    const arrayOfDone = []
    for(let item of taskArray){
        if(item.status.toLowerCase() === "done"){
            arrayOfDone.push(item);
        }
    }

    return arrayOfDone;
}
//This function lists all tasks that are in progress
function listInProgress(taskArray){
    const arrayOfDone = []
    for(let item of taskArray){
        if(item.status.toLowerCase() === "in progress"){
            arrayOfDone.push(item);
        }
    }
    return arrayOfDone;
}
//This function lists all tasks that are todo(haven't been started)
function listTodo(taskArray){
    const arrayOfDone = []
    for(let item of taskArray){
        if(item.status.toLowerCase() === "todo"){
            arrayOfDone.push(item);
        }
    }
    return arrayOfDone;
}

//This function will turn an array into a usable sentence
function makeArraySentence(arrayOfWords, numberOfShifts){
    for(let i = 0; i < numberOfShifts; i++){
        arrayOfWords.shift();
    }
    return arrayOfWords.join(" ");
    
}