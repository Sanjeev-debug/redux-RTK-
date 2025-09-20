import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchProducts=createAsyncThunk(
    "products/fetchProducts",
    async ()=>{
        const Response= await axios.get("https://fakestoreapi.com/products");
        return Response.data;
    }
)





const CardSlice= createSlice({
    name:'card',
    initialState:{items:[]},
    loading:false,
    error:null,
    reducers:{},
    extraReducers:(builder)=>{
        builder
        .addCase(fetchProducts.pending,(state)=>{
            state.loading = true;
        })
        .addCase(fetchProducts.fulfilled,(state,action)=>{
            state.loading=false;
            state.items=action.payload;

        })
        .addCase(fetchProducts.rejected,(state)=>{
            state.loading=false;
            state.error=action.error.message
        });

    }


});
export default CardSlice.reducer;
