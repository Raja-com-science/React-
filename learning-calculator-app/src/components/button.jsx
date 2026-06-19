import styles from "./button.module.css";
const Button=({onButtonClick})=>{
  const ButtonNames=['C','1','2','+','3','4','-','5','6','*','7','8','/','=','9','0','.','%'];
  return ( <>
    <div className={styles.btn10}>
      {ButtonNames.map((ButtonNames)=>(<button type="button" className={styles.two}onClick={()=>{onButtonClick(ButtonNames)}}>{ButtonNames}</button>))}
         </div>
         </>
);
}
export default Button;