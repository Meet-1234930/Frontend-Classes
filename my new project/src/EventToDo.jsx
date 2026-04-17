// import React, { useState } from 'react';

// export default function EventToDo(props) {
//     function handleClick(name) {
//         alert(`You pressed button by ${name}`)
//     }
//     const [tasks, setTasks] = useState([]);

//     function handleSubmit(event) {
//         event.preventDefault()
//         const formData = new FormData(event.currentTarget)
//         const task = formData.get("task").trim()
        
//         if (!task) {
//             alert("Cannot add empty task")
//             return
//         }
        
//         setTasks(prev => [...prev, task])
//         alert(`Task added: ${task}`)
//         event.currentTarget.reset()
//     }

//     return(
//         <>
//         <h1>Event Handling</h1>
//         <button onClick={() => handleClick(props.name)}>click me</button>
//         <form onSubmit={handleSubmit}>
//         <input type="text" name="task" placeholder="Enter your task"/>
//         <button type="submit" value="Add Task">Add Task</button>
//         </form>
//         <ul id="TaskList" onClick={() => handleClick(props.name)}>
//         {tasks.map((t, i) => (
//             <li key={i} id={`task-${i + 1}`}>{t}</li>
//         ))}
//         </ul>
//         </>
//     );
// }

import { useState } from "react";

export default function EventToDo(){
    const[task,setTask]=useState("");
    const[tasks,setTasks]=useState([]);


 function handleSubmit(e) {
    e.preventDefault();

    const taskValue = task.trim();

    if (taskValue === "") {
      alert("Cannot add empty task");
      return;
    }

    setTasks((prevTasks) => [...prevTasks, taskValue]);
    setTask("");
  }

  function handleDelete(index) {
    setTasks((prevTasks) =>
      prevTasks.filter((_, i) => i !== index)
    );
  }


    return(
        <>
      <h1>To Do List</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <ul>
        {tasks.map((item, index) => (
          <li key={index}>
            <span>{item}</span>
            <button
              className="deleteBtn"
              onClick={() => handleDelete(index)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </>
);
}