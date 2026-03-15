import { motion } from "framer-motion";
import heroImg from "../assets/images/heroImg.webp";
import iconHero from "../assets/images/iconHero.svg";
import cercleImg from "../assets/images/cercleImg.svg";
import Button from "./Button";

export const HeroSectionHome = () => {
  return (
    <section className="hero-section">
      {/* حاوية الصورة مع تأثير scale و fade */}
      <motion.div
        className="hero-image-container"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <img src={heroImg} alt="heroImg" className="hero-image" />
        {/* الدائرة تظهر بتأخير */}
        <motion.img
          src={cercleImg}
          alt="circle decoration"
          className="circle-decoration"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </motion.div>

      {/* المحتوى النصي يظهر من الأسفل مع fade */}
      <div className="hero-content-wrapper">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* الخط الصغير مع الأيقونة */}
          <div className="hero-small-line">
            <img src={iconHero} alt="heroIcon" className="hero-icon" />
            <p className="hero-small-text">
              HELPING SENIORS THRIVE WITH CARE
            </p>
          </div>

          {/* العنوان الكبير */}
          <h1 className="hero-title">
            Exceptional Senior Care, Thoughtfully Tailored Comfort
          </h1>

          {/* الفقرة */}
          <p className="hero-paragraph">
            At SerenAge, we provide compassionate adult daycare services
            that go beyond routine care. With personalized attention,
            meaningful activities, and a community-driven environment,
            we help your loved ones live with joy.
          </p>

          {/* الأزرار */}
          <div className="hero-buttons">
            <Button text="MAKE AN ENQUIRY" variant="primary" />
            <Button text="OUR SERVICES" variant="secondary" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};