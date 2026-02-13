import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name:'counter',
    initialState: {
        value: 0,
    }, 
    reducers:{
        increment:(state)=> {
            state.value += 1 ;
        },
        decrement: (state)=> {
            state.value -= 1;
        },
        incrementByAmount:(state,actions)=> {
             state.value *= actions.payload;    
        },
        Reset: (state)=>{
           state.value = 0;
        }
    }
});
export const {Reset,increment,decrement,incrementByAmount} = counterSlice.actions
export default counterSlice.reducer