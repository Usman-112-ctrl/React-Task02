import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="parent">

      <div className="heroText">
        <h1>AWESOME APP</h1>
        <h1>App Landing Template</h1>

        <p>
          An awesome page landing template your app features,
          screenshots, pricing and more.
        </p>

        <ul>
          <li>Amazing Design to Promote Your App</li>
          <li>Fully Responsive and Easy to Customize</li>
          <li>Very Easy to Setup</li>
        </ul>

        <button>START EXPLORING</button>
      </div>

      <div className="phone">
        <div className="screen">
          <h2>AWESOME</h2>
          <p>APP</p>
        </div>
      </div>

    </div>
  );
};

export default Hero;
