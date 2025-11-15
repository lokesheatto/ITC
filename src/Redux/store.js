//
//
//
// import {configureStore} from "@reduxjs/toolkit";
// import counterSlice from "./ReduxReducer"
// const store=configureStore({
//  reducer: counterSlice
// })
// export default store;

import {configureStore} from "@reduxjs/toolkit"
import CounterSlice from "./ReduxReducer";

const store = configureStore({
 reducer: CounterSlice
})

export default store