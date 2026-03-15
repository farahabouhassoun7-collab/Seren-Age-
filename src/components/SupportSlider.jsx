import { useState, useEffect, useRef } from "react";
import imgRose from "../assets/images/imgRose.svg";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { CardsSupport } from "./CardsSupport";
import supportimg1 from "../assets/images/supportimg1.webp";
import supportimg2 from "../assets/images/supportimg2.webp";
import supportimg3 from "../assets/images/supportimg3.webp";
import supportimg4 from "../assets/images/supportimg4.webp";
import supportimg5 from "../assets/images/supportimg5.webp";
import roundedsupportcard1 from "../assets/images/roundedsupportcard1.png";
import roundedsupportcard2 from "../assets/images/roundedsupportcard2.png";
import roundedsupportcard3 from "../assets/images/roundedsupportcard3.png";
import roundedsupportcard4 from "../assets/images/roundedsupportcard4.png";
import roundedsupportcard5 from "../assets/images/roundedsupportcard5.png";
import "./supportSliderStyle.css";

const SuportSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const contentRef = useRef(null);
  const [visible, setVisible] = useState(false);

  const slides = [
    { img: supportimg1, img2: roundedsupportcard1, text: "Companionship" },
    { img: supportimg2, img2: roundedsupportcard2, text: "Assistance" },
    { img: supportimg3, img2: roundedsupportcard3, text: "Support" },
    { img: supportimg4, img2: roundedsupportcard4, text: "Caregiving" },
    { img: supportimg5, img2: roundedsupportcard5, text: "Guidance" },
  ];

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % slides.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

 useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true); // فقط نضيف animate مرة واحدة
        observer.disconnect(); // نوقف المراقبة بعد أول ظهور
      }
    },
    { threshold: 0.3 }
  );
  if (contentRef.current) observer.observe(contentRef.current);
  return () => observer.disconnect();
}, []);

  return (
    <section className="support-slider-section">
      <div 
        ref={contentRef} 
        className={`support-slider-container ${visible ? "animate" : ""}`}
      >
        <div className="support-slider-header">
          <div className="support-slider-label">
            <div className="rose-icon">
              <img src={imgRose} alt="Rose icon" />
            </div>
            <p className="text-label">HEART-CENTERED CARE</p>
          </div>
          <div className="support-slider-title-nav">
            <h2 className="support-slider-title">How We Support Your Loved Ones</h2>
            {/* الأسهم للشاشات الكبيرة فقط */}
            <div className="support-slider-nav desktop-nav">
              <button onClick={handlePrev} className="slider-arrow"><FaArrowLeft /></button>
              <button onClick={handleNext} className="slider-arrow"><FaArrowRight /></button>
            </div>
          </div>
        </div>

        <div className="support-slider-content">
          <div className="slider-wrapper">
            <div
              className="slider-track"
              style={{ transform: `translateX(-${currentIndex * (window.innerWidth > 990 ? 432 : 362)}px)` }}
            >
              {slides.map((slide, index) => (
                <div key={index} className="slide-item">
                  <CardsSupport img1={slide.img} img2={slide.img2} text={slide.text} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* الأسهم للشاشات الصغيرة - تحت الكاردات */}
        <div className="support-slider-nav mobile-nav">
          <button onClick={handlePrev} className="slider-arrow"><FaArrowLeft /></button>
          <button onClick={handleNext} className="slider-arrow"><FaArrowRight /></button>
        </div>
      </div>
    </section>
  );
};

export default SuportSlider;