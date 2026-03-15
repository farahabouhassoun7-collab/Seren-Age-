import img1 from "../assets/images/sec2img1.webp";
import img2 from "../assets/images/sec2img2.svg";
import img3 from "../assets/images/sec2img3.svg";
import { motion } from "framer-motion";

const PragraphSection = () => {
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  const imageReveal = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section
      className="
      bg-background-cream-100 
      pt-24
      px-4
      min-[478px]:px-10
      min-[991px]:px-30
      min-[1200px]:px-56
      "
    >
      <div className="flex items-center justify-center">
        <motion.h1
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="
          uppercase
          arapey-font
          text-background-teal-900
          text-center
          leading-[1.35]
          text-[clamp(20px,3.8vw,48px)]
          "
        >
          At SerenAge, we believe aging

          {/* الصورة الكبيرة (تظهر فقط من شاشة md فأكبر) */}
          <motion.div
            variants={imageReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden md:inline-block w-20 lg:w-24 xl:w-28 mx-2 align-middle lg:mb-6"
          >
            <img src={img1} alt="" className="w-full h-full object-contain"/>
          </motion.div>

          should be embraced

          {/* الصورة الثانية */}
          <motion.div
            variants={imageReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="
            inline-block align-middle mx-1
            w-5 h-5
            min-[478px]:w-7.5 min-[478px]:h-7.5
            min-[991px]:w-12.5 min-[991px]:h-12.5 lg:mt-2
            min-[1200px]:w-15 min-[1200px]:h-15 lg:mb-4
            "
          >
            <img src={img2} alt="" className="w-full h-full object-contain"/>
          </motion.div>

          with dignity, joy, and connection. Our daycare services

          {/* الصورة الثالثة */}
          <motion.div
            variants={imageReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="
            inline-block align-middle mx-1
            w-5 h-5
            min-[478px]:w-7.5 min-[478px]:h-7.5
            min-[991px]:w-12.5 min-[991px]:h-12.5 lg:mt-2
            min-[1200px]:w-15 min-[1200px]:h-15 lg:mb-4
            "
          >
            <img src={img3} alt="" className="w-full h-full object-contain"/>
          </motion.div>

          help seniors live vibrant
        </motion.h1>
      </div>
    </section>
  );
};

export default PragraphSection;