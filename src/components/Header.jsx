import { BrowserRouter, Route, Routes } from "react-router-dom";
import Ucontxt from "./Ucontxt";
import Navbar from "./Navbar";
import Home from "./Home";
import Cart from "./Cart";

const Header = () => {
  return (
    <div>
      <Ucontxt>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/Cart" element={<Cart  />} />
          </Routes>
        </BrowserRouter>
      </Ucontxt>
    </div>
  );
};

export default Header;
