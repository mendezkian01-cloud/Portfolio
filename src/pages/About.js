import React from "react";
import "./About.css";
import myPic from "../assets/images/2x2.jpg"; // Corrected path

export default function About() {
  return (
    <div className="about-container">
      <div className="about-content">

        {/* Hexagon Image */}
        <div className="image-box">
          <img src={myPic} alt="Raj Jeremiah Ocampo" />
        </div>

        {/* Text */}
        <div className="about-text">
          <h2>
            About <span className="highlight">Me</span>
          </h2>

          <p>
           I'm Kian Dave Mendez, a passionate developer dedicated to creating clean, responsive, 
           and visually appealing web applications. I love crafting modern interfaces and 
           continuously working to enhance my skills.
          </p>

          <button>Read More</button>
        </div>

      </div>
    </div>
  );
}
