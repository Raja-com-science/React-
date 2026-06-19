import styles from "./foodinput.module.css";

const FoodInput=({handlekeydown})=>{

  return <input className={styles.input} type="text" placeholder="Someone Add Food" onKeyDown={handlekeydown}></input>
}
export default FoodInput;