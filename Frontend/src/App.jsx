import {Toaster} from "react-hot-toast"
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Collection from "./pages/Collection/Collection";
import About from "./pages/About/About";
import Product from "./pages/Product/Product";
import Login from "./pages/Login/Login";
import PlaceOrder from "./pages/PlaceOrders/PlaceOrder";
import Orders from "./pages/Orders/Orders";
import Navbar from "./components/Navbar/Navbar";
import Contact from "./pages/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Cart from "./pages/Cart/Cart";
import { useState } from "react";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

const App = () => {
  const [showLogin, setShowLogin] = useState(true)
  return (
    <div className="h-screen m-auto px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] fade-in ">
      <Navbar   />
      <ScrollToTop/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart/>}  />
        <Route path="/product/:productId" element={<Product/>}   />
        <Route path="/login" element={<Login />} />
        <Route path="/place-order" element={<PlaceOrder />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
      <Footer />
      <Toaster    position="top-center" />
    </div>
  );
};

export default App;
