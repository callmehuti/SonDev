import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { countSliceStore } from "./redux/selectors";
// import { depositAction, withdrawAction } from "./redux/actions/countActions";
import {
  depositCountAction,
  withdrawCountAction,
} from "./redux/slices/countSlice";

function App() {
  const dispatch = useDispatch();
  const data = useSelector(countSliceStore);
  return (
    <div>
      <div>{data.money}</div>
      <button onClick={() => dispatch(depositCountAction(10))}>Deposit</button>
      <button onClick={() => dispatch(withdrawCountAction(10))}>
        Withdraw
      </button>
    </div>
  );
}

export default App;
