// import { useSelector, useDispatch } from "react-redux";
// import { inc, dec } from "../Redux/ReduxReducer";
//
// export default function Counter() {
//     const count = useSelector((state) => state);
//     const dispatch = useDispatch();
//
//     return (
//         <div>
//             <h1>{count}</h1>
//             <button onClick={() => dispatch(inc())}>+INCRE</button>
//             <button onClick={() => dispatch(dec())}>-DECRE</button>
//         </div>
//     );
// }


import React from 'react';
import {useDispatch, useSelector} from "react-redux";
import {inc,dec} from './ReduxReducer'
function Page() {
    const count = useSelector(state => state)
    const dispatch = useDispatch();
    return (
        <div>
            <h1>
                {count}
            </h1>
            <button onClick={() => dispatch(inc())}>Increment</button><br/>
            <button onClick={() => dispatch(dec())}>Decrement</button>

        </div>
    );
}

export default Page;