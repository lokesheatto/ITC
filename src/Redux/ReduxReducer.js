//
//
// import {createSlice} from "@reduxjs/toolkit";
//
// const CounterSlice=createSlice({
//     name: "counter",
//     initialState:0,
//     reducers:{
//         inc:(state) =>state +1,
//         dec:(state) =>state -1,
//     }
// });
// export const {inc,dec}  = CounterSlice.actions
// export default CounterSlice.reducer;


//reducer file is pure function

//return value -> state

import {createSlice} from  "@reduxjs/toolkit"

const CounterSlice = createSlice({
    name:"counter",
    initialState: 0,
    reducers: {
        inc:state => state + 1,
        dec:state => state -1
    }
})
export const {inc,dec} = CounterSlice.actions//UI APP
export default CounterSlice.reducer// store
