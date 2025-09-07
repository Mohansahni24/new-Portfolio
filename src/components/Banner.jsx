import React, { useEffect, useRef } from "react";
import user from "../assets/images/mohan-01.png";
// import Typed from "typed.js";

const Banner = () => {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ["Software Engineer", "FrontEnd Developer"],
      typeSpeed: 160,
      backSpeed: 140,
      loop: true,
      smartBackspace: false,
    });

    // Cleanup on unmount
    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <div className="banner section" id="home">
      <div className="page-center">
        <div className="content-wrapper">
          <div className="content">
            
            <h2 className="hi">👋 Hi, I'm Mohan</h2>
            <h2> <span ref={typedRef} className="auto-typed"></span></h2>
            <div className="hire-btn">
              
              <a href="https://drive.google.com/file/d/1ydOIFiUglGC_vc5XgRb9Co11yqKBfbWh/view" target="_blank">My Resume</a>
            </div>
          </div>
        </div>
        <div className="image-wrapper">
          <img src={user} alt="user" />
        </div>
      </div>
    </div>
  );
};

export default Banner;
