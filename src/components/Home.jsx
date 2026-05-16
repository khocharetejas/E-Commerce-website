import { useState } from "react";
import Singleproduct from "./Singleproduct";
import products from "../constants/Products";

const Home = () => {
  const [pd] = useState(products);

  return (
    <div>
      <div className="main">
        {pd.map((p) => (
          <div key={p.id}>
            <Singleproduct prod={p} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;