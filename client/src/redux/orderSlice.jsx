import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from "axios";
import { API } from "../api";

// valider la commande : on envoie seulement les ids des livres
export const addorder=createAsyncThunk("order/add" , async(ids)=>{
    try{
        let result=await axios.post(`${API}/order/add`, {products:ids}, {headers:{authorization:localStorage.getItem("token")}});
        return result

    } catch (error) {
        console.log(error)
        return error.response   // contient le message d'erreur (data.msg)

    }
});


const initialState = {
  status:null
}

export const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
  },

  extraReducers: (builder) => {
    builder
      .addCase(addorder.pending, (state) => {
        state.status = "pending";
      })
      .addCase(addorder.fulfilled, (state) => {
        state.status = "success";
      })
      .addCase(addorder.rejected, (state) => {
        state.status = "fail";
      })
  },
})

export default orderSlice.reducer
