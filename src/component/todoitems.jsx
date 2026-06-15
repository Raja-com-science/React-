import TodoItem from "./todoitem";
import styles from "./todoitems.module.css";

const TodoItems=({feacher})=>{
  return (
    <div className={styles.remedy}>
  {feacher.map((item) => (<TodoItem todoitems={item.name} tododate={item.dueDate}></TodoItem>))}</div>
  )
}
export default TodoItems;