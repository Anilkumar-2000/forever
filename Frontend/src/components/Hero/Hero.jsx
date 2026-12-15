import React from "react";
import { assets } from "../../assets/assets";

import "./Hero.css"



const Hero = () => {
  return (
   <div className="hero">
    {/* Hero Left Side */}
    <div className="hero-left">
      
      <div className="hero-our-best-sellers"  >
        <hr className="hr-line" />
        <p>OUR BESTSELLERS</p>
      </div>
      <h2 className="latest-arrivals" >Latest Arrivals</h2>
      <div className="hero-shop-now" >
        <p>SHOP NOW</p>
        <hr className="hr-line" />
      </div>

    </div>
    {/* Hero Right Side */}
    <div className="hero-right" >
     <img src={assets.hero_img}  className="hero-image"  />
    </div>
   </div>
  );
};

export default Hero;
