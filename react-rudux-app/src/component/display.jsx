import { useSelector } from "react-redux";

const Display=({count})=>{
  const counter=useSelector(store=>store.counter);
  return (
    <h3>Counter current value:{counter}</h3>
  )
}
export default Display;