import { useDispatch } from "react-redux";
import { counterAction } from "../store/Counter";
import { useRef } from "react";
import { privacyActions } from "../store/privacy";
const Controls = () => {
  const dispatch = useDispatch();
  const inputElement = useRef();

  const handleIncrement = () => {
    dispatch(counterAction.increment());
  };

  const handleDecrement = () => {
    dispatch(counterAction.decrement());
  };

  const handleAdd = () => {
    dispatch(counterAction.add(inputElement.current.value));
    inputElement.current.value = "";
  };

  const handleSubtract = () => {
    dispatch(counterAction.subtract(inputElement.current.value));
    inputElement.current.value = "";
  };

  const handlePrivacy = () => {
    dispatch(privacyActions.toogle());
    console.log("privacy is called from controls");
  };
  return (
    <>
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <button className="btn btn-primary" onClick={handleIncrement}>
          {" "}
          +1
        </button>
        <button className="btn btn-success" onClick={handleDecrement}>
          {" "}
          -1
        </button>
        <button className="btn btn-warning" onClick={handlePrivacy}>
          {" "}
          Privacy Toggle
        </button>
      </div>
      <br />
      <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
        <input type="text" ref={inputElement} />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add
        </button>
        <button className="btn btn-danger" onClick={handleSubtract}>
          Subtract
        </button>
      </div>
    </>
  );
};
export default Controls;
