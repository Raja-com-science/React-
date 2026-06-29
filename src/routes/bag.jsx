import { useSelector } from "react-redux";
import BagItem from "../component/bagitem";
import BagSummery from "../component/bagsummer";

const Bag=()=>{
  const bagItems=useSelector(state=>state.bag);
  const items=useSelector(state=>state.items);
  const finalItems=items.filter(item=>{
    const itemIndex=bagItems.indexOf(item.id);
    return itemIndex >=0;
  })
  return(
  <main>
      <div className="bag-page">
        <div classNameName="bag-items-container">
            {finalItems.map(item=> <BagItem key={item.id} item={item}></BagItem>)}
         
       </div>
        <BagSummery></BagSummery>
        </div> 

  
    </main>
    
)
}
export default Bag;