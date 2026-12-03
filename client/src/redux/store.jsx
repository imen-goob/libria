import { configureStore } from "@reduxjs/toolkit";
import userSlice  from "./userSlice";
import productSlice  from "./productSlice";
import cartSlice  from "./cartSlice";
import orderSlice  from "./orderSlice";
import uiSlice  from "./uiSlice";


export const store = configureStore({
  reducer: {
     user:userSlice,
     product:productSlice,
     cart:cartSlice,
     order:orderSlice,
     ui:uiSlice
  },
  // nos thunks renvoient la réponse axios entière (comme dans le cours) : on coupe l'avertissement de sérialisation
  middleware:(getDefaultMiddleware)=>getDefaultMiddleware({serializableCheck:false})
  });

// à chaque changement, on sauvegarde le panier et le thème dans le navigateur
store.subscribe(()=>{
  const {cart, ui}=store.getState();
  localStorage.setItem("cart", JSON.stringify(cart.items));
  localStorage.setItem("theme", ui.theme);
});
