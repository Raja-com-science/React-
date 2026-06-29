import { useRef } from "react";
import { useDispatch } from "react-redux";
import { counterActions } from "../store/counter";
import { privacyActions } from "../store/privacy";

const ButtonV=()=>{
  const dispatch=useDispatch();
  const inputElement=useRef();

  const handleAdd=()=>{
 dispatch(counterActions.INCREMENT());
  }
  const handleSub=()=>{
  dispatch(counterActions.decrement());
  }
  const handlePrivicy=()=>{
  dispatch(privacyActions.toggle());
  }
  const handleAsub=()=>{
  dispatch(counterActions.add(inputElement.current.value));
  inputElement.current.value="";
  }
  const handleAadd=()=>{
  dispatch(counterActions.sub(inputElement.current.value));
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