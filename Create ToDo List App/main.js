/*
  Students Tasks:
  [1] Use Sweet Alert If Input Is Empty
  [2] check If Task Is Exist
  [3] Create Delete All Tasks Button
  [4] Create Finish All Tasks Button
  [5] Add To Tasks To The Local Storage
*/

// Setting Up Variables

let theInput = document.querySelector(".add-task input");
let theAddButton = document.querySelector(".add-task .plus");
let tasksContainer = document.querySelector(".tasks-content");
let tasksCount = document.querySelector(".tasks-count span");
let tasksCompleted = document.querySelector(".tasks-completed span");
let isFirstLoad = true;

// 1) إنشاء مصفوفة للمهام
let tasksArray = [];

// Focus On Input Field

window.onload = function () {
    theInput.focus();
};

// 3) تحميل المهام عند فتح الصفحة
// Get Tasks From Local Storage

if (localStorage.getItem("tasks")) {
    tasksArray = JSON.parse(localStorage.getItem("tasks"));

    let noTasksMsg = document.querySelector(".no-tasks-message");
    if (noTasksMsg) {
        noTasksMsg.remove();
    }

    tasksArray.forEach(task => {
        createTask(task.title, task.completed);
    });

    calculateTasks();
}

// Adding The Task

theAddButton.onclick = function () {

    // If Input is Empty
    if (theInput.value.trim() === "") {
        console.log("No Value");

        Swal.fire({
        title: "ما تكتب يسطا",
        text: "متسبهاش فاضية يا زبعا",
        icon: "question"
});
    } else {

        // Check If Task Exists
        let allTasks = document.querySelectorAll(".task-box");

        for (let i = 0; i < allTasks.length; i++) {
            if (allTasks[i].firstChild.textContent.trim().toLowerCase() === theInput.value.trim().toLowerCase()) {
                Swal.fire({
                    icon: "error",
                    title: "Task Exists",
                    text: "This Task Already Exists!"
                });

                return;
            }
        }
        
        let noTasksMsg = document.querySelector(".no-tasks-message");

        // Check If Span With No Tasks Message Is Exist
        if (document.body.contains(noTasksMsg)) {

        // Remove No Tasks Message
        noTasksMsg.remove();
        }

        console.log(theInput.value);

        // Create Task In DOM
        createTask(theInput.value.trim());

        // 2) حفظ المهمة عند الإضافة
        // Add To Array
        tasksArray.push({
            title: theInput.value.trim(),
            completed: false
        });

        // Save To Local Storage
        localStorage.setItem("tasks", JSON.stringify(tasksArray));

        // Empty The Input
        theInput.value = "";

        // Focus On Field
        theInput.focus();

        // Calculate Tasks
        calculateTasks();
    }
};

// Click Events

document.addEventListener("click", function (e) {

    // Delete Task

    if (e.target.className == "delete") {
        console.log("This Is Our Element");

        // 5) حذف المهمة من Local Storage

        let taskText = e.target.parentNode.firstChild.textContent.trim();

        // Remove From Array
        tasksArray = tasksArray.filter(task => task.title !== taskText);

        // Update Local Storage
        localStorage.setItem("tasks", JSON.stringify(tasksArray));

        // Remove Current Task
        e.target.parentNode.remove();

        // Check Number Of Tasks Inside The Container
        // If No Tasks

        //if(tasksContainer.childElementCount === 0) {
        if (tasksContainer.querySelectorAll(".task-box").length === 0) {
            createNoTasks();
        }

        calculateTasks();
    }

    // Delete All Tasks
    
    if (e.target.className == "delete-all") {

        // Remove All Tasks
        tasksContainer.innerHTML = "";

        // 6) حذف جميع المهام

        tasksArray = [];

        localStorage.removeItem("tasks");

        // Create No Tasks Message
        createNoTasks();

        // Calculate Tasks
        calculateTasks();
    }

    // Finish Task

    if (e.target.classList.contains("task-box")) {

        // Toggle Class "finished"
        e.target.classList.toggle("finished");

        // 7) حفظ حالة Finished

        let taskText = e.target.firstChild.textContent.trim();

        tasksArray.forEach(task => {
            if (task.title === taskText) {
                task.completed = e.target.classList.contains("finished");
            }
        });

        localStorage.setItem("tasks", JSON.stringify(tasksArray));

        // Calculate Tasks
        calculateTasks();
   }

   // Finish All Tasks

   if (e.target.className === "finish-all") {

    let allTasks = document.querySelectorAll(".task-box");

    allTasks.forEach((taskElement) => {

        taskElement.classList.add("finished"); 

        let taskText = taskElement.firstChild.textContent.trim();

        tasksArray.forEach((task) => {
            if (task.title === taskText) {
                task.completed = true;
            }
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasksArray));

    calculateTasks();
   }
});

// 4) إنشاء دالة لإنشاء المهمة
// Function To Create Task
function createTask(taskText,completed = false) {

    let mainSpan = document.createElement("span");
    let deleteElement = document.createElement("span");

    let text = document.createTextNode(taskText);
    mainSpan.appendChild(text);

    mainSpan.className = "task-box";

    if (completed) {
        mainSpan.classList.add("finished");
    }

    let deleteText = document.createTextNode("Delete");
    deleteElement.appendChild(deleteText);

    deleteElement.className = "delete";

    mainSpan.appendChild(deleteElement);

    tasksContainer.appendChild(mainSpan);
}

// Function To Create No Tasks Message
function createNoTasks() {

    // Create Message Span Element
    let msgSpan = document.createElement("span");

    // Create The Text Message
    let msgText = document.createTextNode("No Tasks To Show");

    // Add Text To Message Span Element
    msgSpan.appendChild(msgText);

    // Add Class To Message Span
    msgSpan.className = "no-tasks-message";

    // Append The Message Span Element To The Task Container
    tasksContainer.appendChild(msgSpan);
}

// Function To Calculate Tasks
function  calculateTasks() {

    // Calculate All Tasks
    tasksCount.innerHTML = document.querySelectorAll(".tasks-content .task-box").length;

    // Calculate Completed Tasks
    tasksCompleted.innerHTML = document.querySelectorAll(".tasks-content .finished").length;

    let deleteAllButton = document.querySelector(".delete-all");
    let finishAllButton = document.querySelector(".finish-all");

    let allTasks = document.querySelectorAll(".task-box").length;
    let finishedTasks = document.querySelectorAll(".finished").length;

    // Show / Hide Delete All Button & Finish All Button
    // Delete All Button
    if (allTasks > 0) {
        deleteAllButton.style.display = "block";
    } else {
        deleteAllButton.style.display = "none";
    }

    // Finish All Button
    if (allTasks > 0 && allTasks !== finishedTasks) {
        finishAllButton.style.display = "block";
    } else {
        finishAllButton.style.display = "none";
    }

    // 🎯 Show message only once when all tasks are completed
    // ❌ لا تعرض أي alert أول مرة (عند تحميل الصفحة)
    if (isFirstLoad) {
        isFirstLoad = false;
        return;
    }

    // ✅ فقط بعد التفاعل الحقيقي
    if (allTasks > 0 && allTasks === finishedTasks) {
        Swal.fire("🎉 All tasks completed!");
    }
}

// دعم زر Enter

theInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        theAddButton.click();
    }
});
