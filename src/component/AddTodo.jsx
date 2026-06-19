import { useState } from "react";
import styles from "./AddTodo.module.css";

const AddTodo=({onAddTodo})=>{
  const [newTodoNAME,setTodoName]=useState("");
  const [newDueDate,setDueDate]=useState("");

  const handleTodoName=(event)=>{
    setTodoName(event.target.value);
  }
   
  const handleTodoDueDate=(event)=>{
    setDueDate(event.target.value);
  }

  const handleTodoAddButton=()=>{
  onAddTodo(newTodoNAME,newDueDate);
  setTodoName("");
  setDueDate("");
  }

  return ( <>
     <div className="row">
    <div className={`${styles.input} col-6`}>
      <input type="text" placeholder="search Todo List" value={newTodoNAME} onChange={handleTodoName}></input>
    </div>
    <div className={`${styles.input} col-4`}>
      <input type="date" value={newDueDate} onChange={handleTodoDueDate}></input>
    </div>
    <div className={`${styles.button} col-2`}>
      <button type="button" className="btn btn-primary" onClick={handleTodoAddButton}>Add</button>
    </div>
  </div>

  </> )
}
export default AddTodo;