import { configureStore } from "@reduxjs/toolkit";

import counterReducer from './CounterSlice'
import cardReducer from './CardSlice'



const Store=configureStore({
    reducer:{
        counter:counterReducer,
        card:cardReducer,
    }
});

export default Store;