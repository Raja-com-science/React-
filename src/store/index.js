import {configureStore} from "@reduxjs/toolkit";
import itemSlice from "./items";
import fetchStatesSlice from "./fetchStatusSlice";
import bagSlice from "./bagSlice";


const myntraStore=configureStore({
  reducer: {
    items: itemSlice.reducer,
    fetchStatus:fetchStatesSlice.reducer,
    bag:bagSlice.reducer,
  },
})

export default myntraStore;