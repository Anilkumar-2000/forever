import React from "react";

import "./Footer.css";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
 <div className="footer" >
    <div className="footer-child" >
      <div className="footer-left">
        <div>
          <img src={assets.logo} className="footer-logo"  />
          <p className="footer-description" >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim,
            repellat! Eligendi repellendus doloremque odio, facere soluta id
            quos possimus accusantium, pariatur repudiandae, recusandae suscipit
            sed beatae dolorem ducimus non at.
          </p>
        </div>
      </div>
      <div className="footer-right">
        <div className="footer-links" >
            <h2>COMAPANY</h2>
            <p>Home</p>
            <p>Collections</p>
            <p>About</p>
            <p>Conatct</p>
        </div>
          <div  className="footer-links"  >
            <h2>GET IN TOUCH</h2>
            <p>+91 9133712683</p>
            <p>anilkml682@gmail.com</p>
        </div>
      </div>
    </div>
  </div>  
  );
};

export default Footer;
