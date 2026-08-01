import logo from './logo.svg';
import React from 'react';
import './App.css';
import { useState } from 'react';

function App() {

  let [todolist, setTodolist] = React.useState([]);

  let saveToDoList = (event) => {
    
   let toname = event.target.toname.value;
   if(!todolist.includes(toname)) {
    let finalToDoList = [...todolist, toname];
    setTodolist(finalToDoList);
  
   }
   else{
    alert("ToDo name already exists..");
   }

    event.preventDefault();
  }

  let list = todolist.map((value, index)=>{
    return(

     <ToDoListItems value={value} key={index} indexNumber={index}
      todolist={todolist} 
      setTodolist={setTodolist}
     />
    


    )
  })


  return (
    <div className="App">
      <h1>To-do app</h1>
      <form onSubmit={saveToDoList}>
        <input type="text" name ="toname"/> <button>Save</button>
      </form>

      <div className= "outerDiv">
      <ul>
          {list}
      </ul>
      </div>
    </div>
  );
}

export default App;

function ToDoListItems({value, indexNumber, todolist, setTodolist}) {

let[status, setStatus] = useState(false);
let deleteRow = () => {
  let finalData = todolist.filter((v,i)=>i!==indexNumber);
  setTodolist(finalData);

}

let checkStatus = () => {
  setStatus(!status);

}

  return(
      <li className={(status)? 'completetodo': ''} onClick={checkStatus}> {indexNumber+1}{value} <span onClick={deleteRow}> &times; </span></li>
  )
}