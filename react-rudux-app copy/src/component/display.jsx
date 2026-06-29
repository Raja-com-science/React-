import { useSelector } from "react-redux";

const Display=({count})=>{
  const {counterVal}=useSelector(store=>store.counter);
  return (
    <h3>Counter current value:{counterVal}</h3>
  )
}
export default Display;