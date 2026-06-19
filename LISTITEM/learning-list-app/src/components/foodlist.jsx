import ListItem from "./Listitem";

const Foodlist=({items})=>{
  return <>
  <ul className="list-group">
  {items.map((item)=>(<ListItem key={item} 
  Foodlist={item} 
  hendleItem={()=>{
  console.log(`${item} bought`)}}
  ></ListItem>))}
</ul>
</>
}
export default Foodlist;