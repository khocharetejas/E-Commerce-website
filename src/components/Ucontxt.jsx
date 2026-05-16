import { useState, createContext } from "react";

export const cc = createContext();


const Ucontxt = ({ children }) => {
  const [ct, setct] = useState([]);

  return (
    <cc.Provider value={{ ct, setct }}>
      {children}
    </cc.Provider>
  );
};

export default Ucontxt;