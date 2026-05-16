import { useContext } from "react";
import { cc } from "./Ucontxt";

const Singleproduct = (props) => {
  let { ct, setct } = useContext(cc);
  console.log(ct);
  return (
    <div>
      <div className="x">
        <div className="im">
          <img src={props.prod.image} alt="" height={"100%"} width={"100%"} />
        </div>
        <h3>{props.prod.productName}</h3>
        <h3>Rs.{props.prod.price}</h3>
        {ct.includes(props.prod) ? (
          <button
            onClick={() => {
              setct(ct.filter((c) => c.id !== props.prod.id));
            }}
          >
            Remove From Cart
          </button>
        ) : (
          <button
            onClick={() => {
              setct([...ct, props.prod]);
            }}
          >
            Add To Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default Singleproduct;
