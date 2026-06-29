import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsActions } from "../store/items";
import { fetchStatusActions } from "../store/fetchStatusSlice";

const FetchStatus=()=>{
  const fetchStatus=useSelector(store => store.fetchStatus || {});
  const dispatch=useDispatch();
 useEffect(() => {
    if (fetchStatus?.fetchDone) return;

    const controller = new AbortController();
    const signal = controller.signal;

   dispatch(fetchStatusActions.markFetchStarted());
    fetch("http://localhost:8080/items", { signal })
      .then((res) => res.json())
      .then(({ items }) => {
        const cleanItems = JSON.parse(items[0]); 
        dispatch(fetchStatusActions.markFetchDone());
        dispatch(fetchStatusActions.markFetchFinished());
        dispatch(itemsActions.addInitialState(cleanItems));
        
      });

    return () => controller.abort();
  }, []);


return <>
{/* Fetch Done: {fetchStatus?.fetchDone?.toString()} <br/>
Currently Fetching : {fetchStatus?.currentlyFetching?.toString()} */}
</>  
}
export default FetchStatus;