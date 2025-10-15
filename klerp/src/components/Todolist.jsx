import React, { useState } from 'react'


const Todolist = () => {
    const[task,settask]=useState('');
    const[tasks,settasks]=useState([]);
    const addtask=()=>{
        if(task!== ''){
            settasks([...tasks,task])
            settask('');

        }
    }
    const deleteTask = (indexToDelete) => {
  const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
  settasks(updatedTasks);
};

    
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#fcefee',
      fontFamily: 'Arial, sans-serif'
    }}>
      <form style={{
        backgroundColor: '#fff',
        padding: '30px',
        borderRadius: '15px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
        width: '350px',
        textAlign: 'center'
      }}>
        <h1 style={{
          backgroundColor: '#ffb6c1',
          padding: '10px',
          borderRadius: '10px',
          color: '#fff',
          marginBottom: '20px'
        }}>TO DO LIST</h1>

        <input
          type="text"
          value={task}
          onChange={e => settask(e.target.value)}
          placeholder="Enter a task"
          tyle={{
            padding: '10px',
            width: '70%',
            borderRadius: '5px',
            border: '1px solid #ccc',
            marginBottom: '10px'
          }}
        />&nbsp;

        <input
          type="button"
          onClick={addtask}
          value="ADD"
          style={{
            padding: '10px 20px',
            backgroundColor: '#ff69b4',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
          />
          <input
          type="button"
          onClick={deleteTask}
          value="Delete"
          style={{
            padding: '10px 20px',
            backgroundColor: '#ff69b4',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        />
        <ol style={{
          textAlign: 'left',
          marginTop: '20px',
          paddingLeft: '20px'
        }}>
          {tasks.map((element, index) => (
            <li key={index} style={{
              marginBottom: '8px',
              backgroundColor: '#f9f9f9',
              padding: '8px',
              borderRadius: '5px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
            }}>
              {element}
            </li>
          ))}
        </ol>
      </form>
    </div>



  )
}

export default Todolist
