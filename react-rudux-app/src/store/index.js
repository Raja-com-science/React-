import{createStore} from "redux";

const INITIAL_VALUE={
  counter:0,
  privacy:false,
}

const reducer=(store=INITIAL_VALUE,action)=>{
  if(action.type==="INCREMENT"){
    return {...store,counter: store.counter+1};
  }
  if(action.type==="DEREMENT"){
    return {...store,counter: store.counter-1};
  }
  if(action.type==="ADD"){
    return {...store,counter: store.counter+ action.payload.num};
  }
  if(action.type==="SUB"){
    return {...store,counter: store.counter - action.payload.num};
  }
   if(action.type==="PRIVACY"){
    return {...store, privacy: !store.privacy};
  }
  return store;
}
const counter=createStore(reducer);
export default counter;