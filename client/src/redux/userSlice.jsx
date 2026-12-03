import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from "axios";
import { API } from "../api";

// inscription
export const register=createAsyncThunk("user/register" , async(newuser)=>{
    try{
        let result=await axios.post(`${API}/user/register`, newuser);
        return result

    } catch (error) {
        console.log(error)
        return error.response   // la réponse d'erreur contient le message (data.msg)

    }
});

// connexion
export const login=createAsyncThunk("user/login" , async(user)=>{
    try{
        let result=await axios.post(`${API}/user/login`, user);
        return result

    } catch (error) {
        console.log(error)
        return error.response

    }
});

// récupérer l'utilisateur connecté grâce au token
export const getcurrent=createAsyncThunk("user/current" , async()=>{
    try{
        let result=await axios.get(`${API}/user/current`, {headers:{authorization:localStorage.getItem("token")}});
        return result

    } catch (error) {
        console.log(error)
        return error.response

    }
});


const initialState = {
  user:null,
  isAuth:false,
  // true tant qu'on vérifie le token au démarrage (s'il y en a un)
  loading:localStorage.getItem("token") ? true : false,
  status:null
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // déconnexion : on supprime le token
    logout:(state)=>{
      localStorage.removeItem("token");
      state.user=null;
      state.isAuth=false;
    }
  },

  extraReducers: (builder) => {
    builder
    //Register
      .addCase(register.pending, (state) => {
        state.status = "pending";
      })
      .addCase(register.fulfilled, (state, action) => {
        state.status = "success";
        if(action.payload?.data?.token){
          localStorage.setItem("token", action.payload.data.token);
          state.user=action.payload.data.user;
          state.isAuth=true;
        }
      })
      .addCase(register.rejected, (state) => {
        state.status = "fail";
      })
    //Login
      .addCase(login.pending, (state) => {
        state.status = "pending";
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = "success";
        if(action.payload?.data?.token){
          localStorage.setItem("token", action.payload.data.token);
          state.user=action.payload.data.user;
          state.isAuth=true;
        }
      })
      .addCase(login.rejected, (state) => {
        state.status = "fail";
      })
    //Current
      .addCase(getcurrent.pending, (state) => {
        state.loading = true;
      })
      .addCase(getcurrent.fulfilled, (state, action) => {
        state.loading = false;
        if(action.payload?.data?.user){
          state.user=action.payload.data.user;
          state.isAuth=true;
        } else {
          localStorage.removeItem("token");  // token expiré ou invalide
        }
      })
      .addCase(getcurrent.rejected, (state) => {
        state.loading = false;
      })
  },
})

export const { logout } = userSlice.actions

export default userSlice.reducer
