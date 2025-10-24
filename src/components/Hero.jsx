
import React, { useState } from "react";
import "./Hero.css";
import Navbar from "./Navbar";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const cars = [
  {
    src: "/images/lam1.png",
    color: "#3b1c0a",
    title: "Lamborghini Revuelto",
    tagline: "Unleash Power",
    description: `A groundbreaking V12 hybrid supercar that fuses Lamborghini’s 
                      iconic design with futuristic performance. 
                      Pure adrenaline on every road.`,
    style: { width: "1600px", top: "90px", left: "-600px" },
  },
  {
    src: "/images/lam2.png",
    color: "#0b1d14",
    title: "Lamborghini Temerario",
    tagline: "Fearless Evolution",
    description: `A bold mid-engine hybrid V8 supercar that redefines performance. 
                      With futuristic design and electrifying power, 
                      it’s the next chapter of Lamborghini’s legend.`,
    style: { width: "1600px", top: "90px", left: "-600px" },
  },

  {
    src: "/images/lam3.png",
    color: "#B8860B",
    title: "Lamborghini Fenomeno",
    tagline: "Sun Chaserr",
    description: `A visionary concept that pushes design to extremes. 
                                      With aggressive aerodynamics and futuristic presence, 
                                      it’s Lamborghini’s bold statement of innovation.`,
    style: { width: "1600px", top: "90px", left: "-600px" },
  },

  {
    src: "/images/lam4.png",
    color: "#191A1A",
    title: "Lamborghini Temerario",
    tagline: "Shadow Speed",
    description: `A bold evolution of a classic, redefining performance. 
                                                      Aggressive styling meets advanced tech for the ultimate ride.`,
    style: { width: "1600px", top: "90px", left: "-600px" },
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const nextCar = () => {
    setCurrent((prev) => (prev + 1) % cars.length);
  };

  const prevCar = () => {
    setCurrent((prev) => (prev - 1 + cars.length) % cars.length);
  };

  return (
    <motion.div
      className="hero"
      animate={{
        background: `
          radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 60%),
          linear-gradient(to right, ${cars[current].color}, ${cars[current].color})
        `,
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <Navbar />
      <div className="hero-content">
        <div className="hero-text">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              <h1>{cars[current].title}</h1>
              <p className="tagline">{cars[current].tagline}</p>
              <p className="description">{cars[current].description}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hero-bike">
          <div className="arrow left" onClick={prevCar}>
            <FiChevronLeft size={24} />
          </div>

          <div className="bike-wrapper">
            <img src="/images/circle.png" alt="Circle" className="circle" />

            <AnimatePresence mode="wait">
              <motion.img
                key={current}
                src={cars[current].src}
                alt={`Lam ${current + 1}`}
                className="bike"
                style={cars[current].style}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </AnimatePresence>
          </div>

          <div className="arrow right" onClick={nextCar}>
            <FiChevronRight size={24} />
          </div>
        </div>

        <div className="hero-cta">
          <button className="btn buy">Buy Now</button>
          <button className="btn details">View Details</button>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
