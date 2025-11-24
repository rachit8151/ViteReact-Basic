<title>Create a To-Do App where users can type a task and 
click “Add” to append it to the task list.</title>

import { useState } from 'react';
const Practical2_20 = () => {
    const [task, setTask] = useState("")
    const [taskList, setTaskList] = useState([])
    const handleAddTask = () => {
        const newTask = {
            task
        }
        setTaskList([...taskList, newTask])
        setTask("")
    }
    const handleDeleteTask = (index) => {
        const updatedList = taskList.filter((_, i) => i !== index);
        setTaskList(updatedList);
    };
    return (
        <div>
            <input type='text' placeholder='Enter Task' value={task} 
            onChange={(event) => setTask(event.target.value)} />
            <button onClick={handleAddTask}>Add</button>
          
            <table border={1}>
                <tr>
                    <th>S.No</th>
                    <th>Task</th>
                    <th>Action</th>
                </tr>
                {taskList.map((item, index) => (
                <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{item.task}</td>
                    <td>
                        <button onClick={() => handleDeleteTask(index)}>
                        Delete</button>
                    </td>
                </tr>
                ))}
            </table>
          
        </div>
    )
}
export default Practical2_20