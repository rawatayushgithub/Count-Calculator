import { useSelector } from "react-redux";

const DisplayValue = () => {
  const { counterValue } = useSelector((store) => store.counter);
  return (
    <div className="col-lg-6 mx-auto">
      <p className="lead mb-4 value">Counter Current Value {counterValue}</p>
    </div>
  );
};
export default DisplayValue;
