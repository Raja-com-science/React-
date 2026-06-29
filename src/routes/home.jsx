import HomeItem from "../component/HomeItem";
import {useSelector} from "react-redux";

const Home=()=>{
const items=useSelector(store=>store.items);
  return (<>
  
  <main>
        <div className="items-container">
          {items.map(signalItem=><HomeItem key={signalItem.id} item={signalItem}></HomeItem>)}
        </div>
    </main>
  </>)
}
export default Home;