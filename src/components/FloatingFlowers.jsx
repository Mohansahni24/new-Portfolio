import React, { useState } from 'react';

const FloatingFlowers = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleButtonClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="flower-social">
      <button className={`main-button ${isOpen ? 'active' : ''}`} onClick={handleButtonClick}>
        <i className="fa fa-share-alt"></i>
      </button>
      <div className={`petal-container ${isOpen ? 'open' : ''}`}>
        <a
          href="https://x.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="petal"
          style={{
            "--index": 0,
            "--total": 5,
            backgroundColor: "rgb(29, 161, 242)"
          }}
        >
          <i className="fa fa-twitter"></i>
          <span className="tooltip">Twitter</span>
        </a>

        <a
          href="https://github.com/Mohansahni24"
          target="_blank"
          rel="noopener noreferrer"
          className="petal"
          style={{
            "--index": 4,
            "--total": 5,
            backgroundColor: "rgb(36, 41, 46)"
          }}
        >
          <i className="fa fa-github"></i>
          <span className="tooltip">GitHub</span>
        </a>


        <a
          href="https://www.linkedin.com/in/mohansahani0101/"
          target="_blank"
          rel="noopener noreferrer"
          className="petal"
          style={{
            "--index": 3,
            "--total": 5,
            backgroundColor: "rgb(10, 102, 194)"
          }}
        >
          <i className="fa fa-linkedin"></i>
          <span className="tooltip">LinkedIn</span>
        </a>

       


       

       

        
        <a
          href=""
          target="_self"
          rel="noopener noreferrer"
          className="petal"
          style={{
            "--index": 2,
            "--total": 5,
            backgroundColor: "rgb(228, 64, 95)"
          }}
        >
          <i className="fa fa-instagram"></i>
          <span className="tooltip">Instagram</span>
        </a>

        <a
          href=""
          target="_self"
          rel="noopener noreferrer"
          className="petal"
          style={{
            "--index": 1,
            "--total": 5,
            backgroundColor: "rgb(24, 119, 242)"
          }}
        >
          <i className="fa fa-facebook"></i>
          <span className="tooltip">Facebook</span>
        </a>
        
      </div>
    </div>
  );
};

export default FloatingFlowers;