import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import Foodlist from './components/foodlist';
import Heading from './components/Heading'
import ErrorList from "./components/Errorlist";
import Contaner from "./components/Contaner";
import FoodInput from "./components/foodinput";
import { useState } from "react";

function App() {
    let [fooditems,setFoodItems]=useState([]);

   const onKeyDown=(event)=>{
    if(event.key==="Enter"){
      let newFoodItem=event.target.value;
      let newItems=[...fooditems,newFoodItem];
      setFoodItems(newItems);
    }
  }

  return ( <>
    <Contaner>
      <Heading></Heading>
     <FoodInput handlekeydown={onKeyDown}></FoodInput>
      <ErrorList items={fooditems}></ErrorList>
      <Foodlist items={fooditems}></Foodlist>
    </Contaner>
    
     </>
  )
}

export default App
