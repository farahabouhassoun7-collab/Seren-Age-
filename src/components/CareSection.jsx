import { motion } from "framer-motion";
import imgCare from "../assets/images/imgCare.webp";
import imgRose from "../assets/images/imgRose.svg";
import imgMaskCare from "../assets/images/imgMaskCare.svg";
import img24Care from "../assets/images/img24Care.webp";
import imgNurseCare from "../assets/images/imgNurseCare.svg";
import imgHandCare from "../assets/images/imgHandCare.svg";

const CareSection = () => {
  // حركة النصوص: تظهر من الأسفل مع تلاشي
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  // حركة الصور: تظهر مع تكبير خفيف وتلاشي
  const imageReveal = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section className="bg-background-blue-300 w-full py-20 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-2 items-center">

        {/* ===== الجزء الأيمن: الصور ===== */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center mt-12 order-2 md:order-1"
        >
          <div className="relative w-full md:w-[85%] h-175 overflow-hidden rounded-lg">
            {/* الصورة الأساسية */}
            <motion.img
              variants={imageReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              src={imgCare}
              alt="Care"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* صورة الماسك العلوية */}
            <motion.img
              variants={imageReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              src={imgMaskCare}
              alt="Mask"
              className="absolute bottom-0 left-0 w-full h-auto"
            />
          </div>
        </motion.div>

        {/* ===== الجزء الأيسر: النصوص ===== */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid mt-14 order-1 md:order-2"
        >
          {/* العنوان الفرعي مع الأيقونة */}
          <div className="flex gap-2.5 items-center">
            <motion.img
              variants={imageReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              src={imgRose}
              alt="Rose"
            />
            <motion.h4
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="uppercase text-[14px] font-[450] text-background-teal-900"
            >
              Thoughtful care for every need
            </motion.h4>
          </div>

          {/* العنوان الرئيسي */}
          <motion.h2
            variants={fadeUpSlow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-2 arapey-font text-[60px] text-background-teal-900 font-medium leading-[1.2]"
          >
            Care that Your Loved Ones Deserve
          </motion.h2>

          {/* قائمة الخدمات (ثلاثة عناصر) */}
          <div className="grid gap-6 mt-6">
            {/* العنصر 1: 24/7 Nursing Staff */}
            <motion.div
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex gap-4 border-t border-background-teal-900 py-3"
            >
              <motion.img
                variants={imageReveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                src={img24Care}
                alt="24/7"
                className="w-24 h-24 mt-4"
              />
              <div className="grid gap-2">
                <h4 className="arapey-font text-background-teal-900 text-[30px]">24/7 Nursing Staff</h4>
                <p className="text-background-teal-800">
                  We begin by getting to know your loved one’s needs, preferences,
                  and daily routine to ensure the right fit.
                </p>
              </div>
            </motion.div>

            {/* العنصر 2: Quality Support */}
            <motion.div
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-4 border-t border-background-teal-900 py-3"
            >
              <motion.img
                variants={imageReveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                src={imgNurseCare}
                alt="Quality"
                className="w-24 h-24 mt-4"
              />
              <div className="grid gap-2">
                <h4 className="arapey-font text-background-teal-900 text-[30px]">Quality Support</h4>
                <p className="text-background-teal-800">
                  Our team designs a customized care plan focused on health,
                  social connection, and overall well-being.
                </p>
              </div>
            </motion.div>

            {/* العنصر 3: Resident Care */}
            <motion.div
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex gap-4 border-t border-background-teal-900 py-3"
            >
              <motion.img
                variants={imageReveal}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                src={imgHandCare}
                alt="Resident"
                className="w-24 h-24 mt-2"
              />
              <div className="grid gap-2">
                <h4 className="arapey-font text-background-teal-900 text-[30px]">Resident Care</h4>
                <p className="text-background-teal-800">
                  From engaging activities to nutritious meals and social time,
                  each day at SerenAge is full of comfort and care.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CareSection;