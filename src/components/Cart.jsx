import { useContext, useEffect, useState } from "react";
import { cc } from "./Ucontxt";
import Singleproduct from "./Singleproduct";

const Cart = () => {
  const { ct } = useContext(cc);
  const [total, settotal] = useState(0);

  useEffect(() => {
    settotal(
      ct.reduce((x, y) => {
        return x + y.price;
      }, 0)
    );
  }, [ct]);

  return (
    <div>
      <h1>MyCart</h1>
      <h2>Total Rs. {total}</h2>

      <div className="main">
        {ct.map((prx, i) => (
          <div key={i}>
            <Singleproduct prod={prx} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Cart;