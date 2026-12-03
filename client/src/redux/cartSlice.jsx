import { createSlice } from '@reduxjs/toolkit'

// le panier est gardé dans le navigateur (localStorage) pour ne pas le perdre au rafraîchissement
const saved = JSON.parse(localStorage.getItem("cart")) || [];

const initialState = {
  items:saved
}

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // livre numérique : une seule fois dans le panier
    addtocart:(state, action)=>{
      if(!state.items.find((el)=>el._id===action.payload._id)){
        state.items.push(action.payload);
      }
    },
    removefromcart:(state, action)=>{
      state.items=state.items.filter((el)=>el._id!==action.payload);
    },
    clearcart:(state)=>{
      state.items=[];
    }
  },
})

export const { addtocart, removefromcart, clearcart } = cartSlice.actions

export default cartSlice.reducer
