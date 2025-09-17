import { useState } from "react";

function ToDoListBro()
{
    const [tasks, setTasks] = useState([
        "eat breakfast",
        'take a shower',
        'walk a dog'
    ]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(e){
        setNewTask(n => e.target.value);
    };

    function addTask(){
        if(newTask.trim() !== ""){
            setTasks(t => [...t, newTask]);
            setNewTask("");
        }
    }

    function deleteTask(index){
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(t => updatedTasks);
    }

    function moveTaskUp(index){
        if(index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index-1], updatedTasks[index]];
            setTasks(t => updatedTasks);
        }
    }

    const moveTaskDown = (index) => {
        if(index < tasks.length -1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index+1], updatedTasks[index]];
            setTasks(t => updatedTasks);
        }
    };

    return (
        <div className="to-do-list">
            <h1>To Do List</h1>
            <div>
                <input 
                    type="text"
                    placeholder="Enter a task..."    
                    value={newTask}
                    onChange={handleInputChange}
                />
                <button 
                    className="addBtn"
                    onClick={addTask}>
                    Add a task
                </button>
            </div>

            <ol>
                {
                    tasks.map((element, index) => {
                        return (
                            <li key={index}>
                                <span className="text">
                                    {element}
                                </span>
                                <button
                                    className="deleteBtn"
                                    onClick={() => deleteTask(index)}>
                                    Delete
                                </button>
                                <button
                                    className="moveBtn"
                                    onClick={() => moveTaskUp(index)}>
                                    ☝️
                                </button>
                                <button
                                    className="moveBtn"
                                    onClick={() => moveTaskDown(index)}>
                                    👇
                                </button>
                            </li>
                        );
                    })
                }
            </ol>
        </div>
    );
}

export default ToDoListBro;