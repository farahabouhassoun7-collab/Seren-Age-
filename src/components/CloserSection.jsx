import { useRef } from "react";
import { motion } from "framer-motion";
import imgRose from "../assets/images/imgRose.svg";
import closerSecCoverImg from "../assets/images/closerSecCoverImg.svg";
import closerSecPepoleImg1 from "../assets/images/closerSecPepoleImg1.webp";
import closerSecPepoleImg2 from "../assets/images/closerSecPepoleImg2.webp";
import ButtonCloserSec from "./ButtonCloserSec";
import Button from "./Button";

const CloserSection = () => {
  const ref = useRef(null);

  // تعريف حركة النصوص (من الأسفل مع تلاشي)
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  // تعريف حركة الصور (تكبير خفيف مع تلاشي)
  const imageReveal = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section ref={ref} className="w-full py-20 bg-background-cream-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header (الوردة والنص) */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="flex gap-2"
        >
          <img className="mb-0.5" src={imgRose} alt="imgRose" />
          <h4 className="arapey-font text-[20px] font-medium text-background-teal-900">
            WE ARE ALWAYS CLOSE
          </h4>
        </motion.div>

        {/* Title + Button (للكبير) */}
        <div className="flex flex-col min-[991px]:flex-row min-[991px]:justify-between mt-5 gap-4">
          <motion.h2
            variants={fadeUpSlow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="arapey-font 
              text-[60px] leading-17 text-background-teal-800 max-w-175
              max-[1200px]:text-[50px] max-[1200px]:leading-[1.3] 
              max-[991px]:text-[40px] max-[991px]:leading-14
              max-[767px]:text-[32px] max-[767px]:leading-10
              max-[560px]:text-[28px] max-[560px]:leading-9"
          >
            Helpful Articles, Stories & Guidance for Seniors
          </motion.h2>

          {/* الزر العلوي - يظهر فقط للشاشات الكبيرة */}
          <motion.div
            variants={fadeUpSlow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="min-[768px]:block max-[767px]:hidden min-[991px]:mt-20"
          >
            <Button text="View More Blog" variant="primary" />
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="flex max-[990px]:gap-8 min-[991px]:gap-6 mt-12 max-[815px]:flex-col">
          {/* Left Big Card */}
          <motion.div
            variants={fadeUpSlow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col min-[991px]:flex-1 bg-background-purple-600-80 rounded-[10px] max-[991px]:w-[90%] max-[815px]:w-full"
          >
            <div className="pt-7 px-6 grid gap-3">
              <p className="text-[16px] text-background-teal-800 font-[450]">
                August 7, 2025
              </p>
              <h3 className="arapey-font text-[30px] text-background-teal-900 font-medium leading-10 max-[990px]:text-[24px] max-[990px]:leading-8 break-words">
                Physical Activities for Older Adults
              </h3>
              <p className="text-[16px] text-background-teal-800">
                Light exercises like walking or stretching help seniors stay strong, balanced, and independent.
              </p>
              <div className="mt-3 max-[991px]:my-5">
                <ButtonCloserSec text="Read Full Post" />
              </div>
            </div>
            <motion.div
              variants={imageReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-12 hidden min-[990px]:block"
            >
              <img src={closerSecCoverImg} alt="" className="rounded-[10px]" />
            </motion.div>
          </motion.div>

          {/* Right Small Cards */}
          <div className="max-[990px]:mt-4 min-[991px]:flex min-[991px]:flex-2 min-[991px]:gap-4">
            {[closerSecPepoleImg1, closerSecPepoleImg2].map((img, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpSlow}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                className="group cursor-pointer w-full flex max-[560px]:flex-col gap-3 min-[991px]:flex-col"
              >
                {/* Image */}
                <div className="relative overflow-hidden rounded-[10px]
                                max-[767px]:w-[40%] max-[560px]:w-full min-[767px]:w-[45%] min-[991px]:w-full
                                max-[991px]:mb-5 max-[560px]:mb-3">
                  <img
                    src={img}
                    alt=""
                    className="w-full h-auto rounded-[10px] transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-purple-600 opacity-0 transition-opacity duration-300 group-hover:opacity-30 pointer-events-none"></div>
                </div>

                {/* Text */}
                <div className="flex flex-col justify-start pt-6
                                w-[55%] min-[991px]:w-full gap-1
                                max-[991px]:ml-4 max-[560px]:ml-0 max-[560px]:pt-0
                                max-[767px]:w-[60%] max-[767px]:ml-3 max-[560px]:w-full">
                  <p className="text-[14px] text-background-teal-800 font-[450]">
                    August 7, 2025
                  </p>
                  <h3 className="arapey-font text-background-teal-800 text-[24px] leading-8 wrap-break-word
                                 max-[560px]:mt-2 max-[560px]:mb-4 transition-all duration-300 group-hover:underline">
                    {idx === 0
                      ? "Physical Activities for Older Adults"
                      : "The Importance Of Social Engagement For Seniors"}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* نسخة الزر للشاشات الصغيرة */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 max-[767px]:block hidden max-[480px]:w-full"
        >
          <Button text="View More Blog" variant="primary" className="max-[480px]:w-full!" />
        </motion.div>
      </div>
    </section>
  );
};

export default CloserSection;