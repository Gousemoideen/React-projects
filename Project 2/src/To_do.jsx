import React, { useState, useEffect } from 'react';

function To_do() {
    const [taskList, setTaskList] = useState([]);
    const [task, setTask] = useState("");

    useEffect(() => {
       
        console.log(taskList);
    }, [taskList]); 

    const handleChange = (event) => {
        setTask(event.target.value);
    }

    const add = () => {
 
        if (task.trim() !== "") {
            const newTask = task;
            
            setTaskList(currentList => [...currentList, newTask]);
            
            
            setTask(""); 
        }
        
    }

    const del = (index) => {
        console.log(index);
        setTaskList(currentTasks => currentTasks.filter((_,i) => i !== index));
    }

    const up = (index) => {
        console.log("Hello");
        if(index > 0) {
            const updatedList = [...taskList];
            [updatedList[index],updatedList[index-1]] = [updatedList[index-1],updatedList[index]]
            setTaskList(updatedList);
        }
    }

    const down = (index) => {
        console.log("Down");
        if(index<taskList.length) {
            const updatedList = [...taskList];
            [updatedList[index],updatedList[index+1]] = [updatedList[index+1],updatedList[index]]
            setTaskList(updatedList);
        }
    }


    


    return (

        <div className="container" >

            <h1 id="toptitle">To-Do List</h1>

            <div className="bcont">

            <input type="text" id="input" value={task} onChange={handleChange} placeholder=" Enter a task..." ></input>
            <button className="btn" id="add" onClick={() => add()} >Add</button>

            </div>

            <div id="tasks">
                <h1 id="title">Tasks</h1>
            <ol>
                {taskList.map((task,id) => <li
                 key={id}>{task}
                <button className="btn del" onClick={() => del(id)}>Delete</button>
                <button className="btn up" onClick={() => up(id)}>👆</button>
                <button className='btn down' onClick={() => down(id)}>👇</button>
                </li>)}
            </ol>
            </div>
            

        </div>
    )
}

export default To_do;