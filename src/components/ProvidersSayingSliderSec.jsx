import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import imgRose from "../assets/images/imgRose.svg";
import img1slide2 from "../assets/images/img1slide2.svg";
import img2slide2 from "../assets/images/img2slide2.svg";
import img3slide2 from "../assets/images/img3slide2.svg";
import CardProviderSlider from "./CardProviderSlider";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import "./ProvidersSayingStyle.css";

const ProvidersSayingSliderSec = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoSlideRef = useRef(null);

  const slides = [
    {
      img: img1slide2,
      text: "I can't express enough how grateful I am for the care provided by the Ongoing Care Company. My mother has been a client for over a year now, and the level of attention and compassion she receives is truly outstanding.",
      name: "Doctor Galileo",
      background: "#def3fe"
    },
    {
      img: img1slide2,
      text: "Since enrolling my mom at the center, she's been more active, alert, and social. I used to worry constantly while I was at work — now I can breathe easier knowing she's in good hands and smiling more than ever.",
      name: "Samantha R.",
      background: "#f2ecd5"
    },
    {
      img: img2slide2,
      text: "These folks gave me my laughter back. Between the music sessions, good food, and friendly faces, my days aren't so lonely anymore.",
      name: "Doctor Galileo",
      background: "#def3fe"
    },
    {
      img: img3slide2,
      text: "I never thought I'd enjoy going anywhere outside my home at this age, but this place feels like a second family.",
      name: "Mary Thompson",
      background: "#f2ecd5"
    },
  ];

  // تشغيل السلايدر التلقائي
  const startAutoSlide = () => {
    stopAutoSlide();

    autoSlideRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
  };

  // إيقاف السلايدر التلقائي
  const stopAutoSlide = () => {
    if (autoSlideRef.current) {
      clearInterval(autoSlideRef.current);
      autoSlideRef.current = null;
    }
  };

  // الحركة التلقائية
  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, [slides.length]);

  const handleNext = () => {
    stopAutoSlide();
    setCurrentIndex((prev) => (prev + 1) % slides.length);
    startAutoSlide();
  };

  const handlePrev = () => {
    stopAutoSlide();
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    startAutoSlide();
  };

  return (
    <section className="providers-slider-section">
      {/* HEADER */}
      <div className="providers-slider-container">
        <div className="providers-slider-header">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="providers-slider-label"
          >
            <img src={imgRose} alt="rose icon" />
            <h4 className="providers-label-text">
              HELPING SENIORS THRIVE WITH CARE
            </h4>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="providers-slider-title"
          >
            Hear What Providers are Saying About SerenAge Old Care
          </motion.h2>
        </div>

        {/* SLIDER */}
        <div className="providers-slider-content">
          <div className="providers-slider-wrapper">
            <div
              className="providers-slider-track"
              style={{
                transform: `translateX(calc(50% - ${
                  currentIndex *
                  (window.innerWidth > 990
                    ? 532
                    : window.innerWidth > 477
                    ? 462
                    : window.innerWidth)
                }px - 50%))`,
              }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="providers-slide-item">
                  <CardProviderSlider
                    img={slide.img}
                    text={slide.text}
                    name={slide.name}
                    background={slide.background}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ARROWS */}
        <div className="providers-slider-nav">
          <button onClick={handlePrev} className="providers-arrow">
            <FaArrowLeft />
          </button>
          <button onClick={handleNext} className="providers-arrow">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProvidersSayingSliderSec;