import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import Componant from "./component/componant";
import Head from "./component/heading";
import AddTodo from "./component/AddTodo";
import TodoItems from "./component/todoitems";
import { useState } from "react";
import WelcomeMsg from "./component/Welcomemsg";


function App() {
  
  const [newTodoVal,setNenTodoVal]=useState([]);

  const handleTodoItem=(itemName,itemDueDate)=>{
    // console.log(`currnen valeu is name; ${itemName} and date; ${itemDueDate}`);
    let newVarivle=[...newTodoVal,{name: itemName, dueDate: itemDueDate}];
   setNenTodoVal(newVarivle);
  };
   const handleDlete=(todoItemName)=>{
   let newTodoItems=newTodoVal.filter((items) => items.name !== todoItemName);
   setNenTodoVal(newTodoItems);
  };

  
 return ( <><Componant><center>
  <Head></Head>
   <AddTodo onAddTodo={handleTodoItem}></AddTodo>
   <WelcomeMsg onTodoItems={newTodoVal}></WelcomeMsg>
   <TodoItems onTodoItems={newTodoVal} onTodoDelet={handleDlete}></TodoItems>


</center>
</Componant>
</>)
}

export default App
