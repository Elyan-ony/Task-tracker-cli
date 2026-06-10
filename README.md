# Task-tracker-cli
A task tracker CLI project

This project is a simple task tracker command line interface application.

It's used in the terminal.

Each tasks that is created is given a unique id that you can use to update, delete, mark as in progress and mark as done.

The time of creation of each task is stated and when you update otherwise change the description of the task the time for that is registered as well.

Here's how to use the app:

There are 9 keywords:

add: 
add enter taskDescription
example - add Go for a run
[This will add task to file and store]

delete:
delete taskId
example - delete 0
[This will delete the task with the id you pick. Make sure the second word is a number when using this keyword]

update:
update taskId taskDescription
example - update 1 Go for a swim
[This will change the description of any task. Make sure the second word is a number when using this keyword]

mark-in-progress:
mark-in-progress taskId
example - mark-in-progress 1
[This will mark the task with the id as in progress. The status will change to in progress]

mark-done:
mark-done taskId
example = mark-done 3
[This will mark the task with the id as done. The status will change to in done]

list:
list
example: list 
[For this keyword just type list and it will list all the tasks you have]

list-in-progress:
list-in-progress
example: list-in-progress 
[This key word will list every task that's in progress]

list-done:
list-done
example: list-done
[This keyword will list all finished tasks]

list-todo:
list-todo
example - list-todo
[This keyword will list tasks that are yet to be done]


Hope you enjoy this application and if you're so kind as to even use it in your daily life i would be honored. Thanks,

project url - https://roadmap.sh/projects/task-tracker