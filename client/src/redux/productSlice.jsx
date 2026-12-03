import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from "axios";
import { API } from "../api";

export const getproducts=createAsyncThunk("product/get" , async()=>{
    try{
        let result=await axios.get(`${API}/product`);
        return result

    } catch (error) {
        console.log(error)

    }
});


const initialState = {
  productlist:[],
  status:null
}

export const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
  },

  extraReducers: (builder) => {
    builder
    //Get
      .addCase(getproducts.pending, (state) => {
        state.status = "pending";
      })
      .addCase(getproducts.fulfilled, (state, action) => {
        state.status = "success";
        state.productlist = action.payload?.data?.products || [];
      })
      .addCase(getproducts.rejected, (state) => {
        state.status = "fail";
      })
  },
})

export default productSlice.reducer
