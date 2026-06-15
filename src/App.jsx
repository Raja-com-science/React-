import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import Head from "./component/heading";
import TodoList from "./component/todolist";
import TodoItem from "./component/todoitem";
import TodoItems from "./component/todoitems";

function App() {
  const todoitems=[
    {
      name: "Buy Milk",
      dueDate:"4/06/2026",
    },
    {
      name: "Go to school",
      dueDate:"5/06/2026",
    },
    {
       name: "Go to Market",
       dueDate:"06/06/2026",
    }
  ]
 return (
    <>
     <center>
      <Head/>
     <TodoList/>
    <TodoItems feacher={todoitems}></TodoItems>
     </center>
    </>
  )
}

export default App
