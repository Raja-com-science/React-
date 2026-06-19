import TodoItem from "./todoitem";

const TodoItems=({onTodoItems,onTodoDelet})=>{
  return ( <>
    {onTodoItems.map((items,index)=>(<TodoItem key={index} todoname={items.name} tododueDate={items.dueDate} onTodoDelet={onTodoDelet}></TodoItem>))}
   </>)
}
export default TodoItems;