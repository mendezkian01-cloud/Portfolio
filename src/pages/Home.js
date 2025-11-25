import React from "react";
import myPic from "../assets/images/2x2.jpg";
import "./Home.css";

export default function Home() {
  return (
    <section className="home-container">
      <div className="home-left">
        <h3>Hello, It's Me</h3>
        <h1>Kian Dave Mendez</h1>
        <h2>
          And I'm a <span className="highlight">Frontend Developer</span>
        </h2>

        <p>
          I create responsive, modern, and user-friendly web applications using
          React and JavaScript.
        </p>

        <div className="socials">
          <a href="#"><i className="fab fa-facebook"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-linkedin"></i></a>
        </div>

        <div className="buttons">
          <button className="btn-primary">Download CV</button>
          <button className="btn-outline">Contact Me</button>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div className="home-right">
        <div className="hexagon">
          <img src={myPic} alt="profile" />
        </div>
      </div>
    </section>
  );
}