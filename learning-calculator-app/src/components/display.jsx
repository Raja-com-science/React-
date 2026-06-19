import styles from "./display.module.css";

const Display=({newValue})=>{
  return (
   <input className={styles.Display} type="text" value={newValue} readOnly></input>
  )
}
export default Display;