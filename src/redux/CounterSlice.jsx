import { createSlice } from "@reduxjs/toolkit";



const CounterSlice=createSlice({
    name:'counter',
    initialState:{value:0},
    reducers:{
        increment:(state,action)=>{state.value =state.value + action.payload},
        decrement:(state,action)=>{state.value =state.value - action.payload},
        reset:(state)=>{state.value = 0}
    }
});

export const {increment,decrement,reset}=CounterSlice.actions;
export default CounterSlice.reducer;