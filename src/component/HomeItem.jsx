import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";
import { IoMdAddCircle } from "react-icons/io";
import { IoRemoveCircleOutline } from "react-icons/io5";
import BagItem from "./bagitem";

const HomeItem=({item})=>{

  const dispatch=useDispatch();
  const bagitems=useSelector(store=>store.bag);
  const elementFound=bagitems.indexOf(item.id) >=0;

  const handleAddToBag=()=>{
    dispatch(bagActions.addToBag(item.id));
  }
  const hanleRemove=()=>{
    dispatch(bagActions.removeFromBag(item.id));
  }


  return (<>
   <div className="item-container">
     <img className="item-image" src={`/${item?.image}`} alt="item image" />
      <div className="rating">
          {item.rating?.stars} ⭐ | {item.rating?.count}
      </div>
      <div className="company-name">{item.company}</div>
      <div className="item-name">{item.item_name}</div>
      <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
      </div>
      {elementFound ?
      <button type="button" class="btn btn-add-bag btn-danger" onClick={hanleRemove}> <IoRemoveCircleOutline />Remove</button> : 
      <button type="button" class="btn btn-add-bag btn-success" onClick={handleAddToBag}> <IoMdAddCircle />Add To Bag</button>}
      
    </div>
  </>)
}
export default HomeItem;