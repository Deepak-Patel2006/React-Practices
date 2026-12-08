import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name:'auth',
    initialState:{
        user:'',
        verified:false
    },
    reducers:{
        addUser:(state,action)=>{
            state.user = action.payload
            state.verified = true
        },
        removeUser:(state)=>{
            state.user = null
            state.verified = false
        },
    },
})

 export const {addUser,removeUser} = authSlice.actions;
 export default authSlice.reducer;
