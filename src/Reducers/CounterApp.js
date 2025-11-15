import { useSelector, useDispatch } from "react-redux";
import { inc, dec } from "../Redux/ReduxReducer";

export default function Counter() {
    const count = useSelector((state) => state);
    const dispatch = useDispatch();

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={() => dispatch(inc())}>+</button>
            <button onClick={() => dispatch(dec())}>-</button>
        </div>
    );
}