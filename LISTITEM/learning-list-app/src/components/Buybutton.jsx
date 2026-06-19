import { useState } from "react"
import styles from "./Buybutton.module.css";
const BuyButton=({onBtnClick})=>{
  const [isActive, setIsActive]=useState(false);

 let handleActive=(event)=>{
  setIsActive(!isActive);
  if(onBtnClick){
    onBtnClick(event);
  }

 }  
  return(<>
  <button className={`${styles.dolu} btn btn-primary`}
  style={{
      backgroundColor: isActive? "blue":"red",
      color:"white",
  }}
  onClick={handleActive}

  >{isActive?"Bought":"Buy"}</button>
  </>)
  
}
export default BuyButton;