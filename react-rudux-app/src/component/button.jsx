import { useRef } from "react";
import { useDispatch } from "react-redux";

const ButtonV=({onAdd,onSub})=>{
  const dispatch=useDispatch();
  const inputElement=useRef();

  const handleAdd=()=>{
  dispatch({type: "INCREMENT"});
  }
  const handleSub=()=>{
  dispatch({type: "DEREMENT"});
  }
  const handlePrivicy=()=>{
  dispatch({type: "PRIVACY"});
  }
  const handleAsub=()=>{
  dispatch({type: "ADD",
  payload:{
    num:eval(inputElement.current.value),
  },
  });
  inputElement.current.value="";
  }
  const handleAadd=()=>{
  dispatch({type: "SUB",
  payload:{
    num:eval(inputElement.current.value),
  },
  });
  inputElement.current.value="";
  }
  return (<>
  <button type="button" className="btn btn-primary btn-1" onClick={handleAdd}>+1</button>
  <button type="button" className="btn btn-success btn-1" onClick={handleSub}>-1</button>
  <button type="button" className="btn btn-warning" onClick={handlePrivicy}>Privacy Toggle</button>
  <br/>
  <input type="text" ref={inputElement} className="for" />
  <button type="button" className="btn btn-info pur" onClick={handleAsub}>Add</button>
  <button type="button" className="btn btn-danger"onClick={handleAadd}>Subtract</button>
  </>)
}
export default ButtonV;