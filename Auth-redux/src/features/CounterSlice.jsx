import { createSlice } from "@reduxjs/toolkit";

const CounterSlice = createSlice({
    name:"counter",
    initialState: {
        count:0,
    },
    reducers:{
        incre:(state)=>{
            state.count++;
        },
        decre:(state)=>{
            state.count--;
        },
        incrementVal:(state,action)=>{
            state.count += action.payload;
        },
    },
});

export const {incre,decre,incrementVal} = CounterSlice.actions; 
export default CounterSlice.reducer;