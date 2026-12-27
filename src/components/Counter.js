import { useContext } from "react";
import { useSelector, useDispatch } from "react-redux";
import { UserContext } from "../context/UserContext";
import { increment, decrement } from "../redux/actions";
import Button from "./Button";

const Counter = () => {
  const { user } = useContext(UserContext);
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>{user}'s Counter: {count}</h2>
      <Button onClick={() => dispatch(increment())}>+</Button>
      <Button onClick={() => dispatch(decrement())}>-</Button>
    </div>
  );
};

export default Counter;
