import styles from "./Listitem.module.css";
import FoodInput from "./foodinput";
import BuyButton from "./Buybutton";
import { useState } from "react"
const ListItem=({Foodlist,hendleItem})=>{
  const [isclicked, setIsClicked]=useState(false);
  return ( <>
    <li className={`${styles["quen"]} list-group-item`}
    style={{
      backgroundColor:isclicked?"pink":"white",
    }}>
    <span>{Foodlist}</span>
    <BuyButton  onBtnClick={(event)=>{
    setIsClicked(!isclicked);
    hendleItem && hendleItem(event)}}></BuyButton>
    </li>
    </>
  );
}
export default ListItem;