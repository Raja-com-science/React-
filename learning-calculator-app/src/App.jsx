import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import styles from "./App.module.css";
import Display from "./components/display";
import Button from  "./components/button";
import { useState } from "react";
function App() {
   const [newValue,setValue]=useState("");
   const onButtonClick=(buttontext)=>{
    if(buttontext==='C'){
     setValue("");
    }else if(buttontext==="="){
     setValue(String(eval(newValue)));
    }else{
     const newDisplayValue=newValue+buttontext;
     setValue(newDisplayValue);
    }
   }

 return ( <>
      <div className={styles.Cal}>   
       <div className={styles.one}>Calculator</div>
       <Display newValue={newValue}></Display>
       <Button onButtonClick={onButtonClick}></Button>
       </div>
       </>
);
}

export default App;
