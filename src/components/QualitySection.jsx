import { motion } from "framer-motion";

import imgRose from "../assets/images/imgRose.svg";
import person1 from "../assets/images/person1.webp";
import person2 from "../assets/images/person2.webp";
import person3 from "../assets/images/person3.webp";
import person4 from "../assets/images/person4.webp";
import person5 from "../assets/images/person5.webp";
import cercleImg from "../assets/images/cercleImgQualitySec.webp";
import arrowImg from "../assets/images/arrowImg.svg";
import cercleImg2 from "../assets/images/cercleImg2.svg";

const QualitySection = () => {
  // حركة النصوص من الأسفل
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  // حركة الكاردات (ظهور مع تكبير خفيف)
  const fadeInScale = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  // حركة بسيطة للصور (تلاشي + تكبير)
  const imageReveal = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section className="w-full py-20 px-6 bg-background-cream-100">
      <div className="max-w-7xl mx-auto grid min-[991px]:grid-cols-2 gap-12 items-start">

        {/* الجانب الأيسر: النصوص */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative grid gap-6"
        >
          <div className="flex gap-2.5 items-center">
            <img src={imgRose} alt="" />
            <h4 className="uppercase text-[14px] font-[450] text-background-teal-900">
              WE ARE ALWAYS CLOSE
            </h4>
          </div>

          <h2 className="arapey-font text-[55px] font-medium leading-18 text-background-teal-800">
            We Deliver the Highest Quality In-Home Care
          </h2>

          <p className="text-background-teal-800">
            Choosing SerenAge means placing your loved ones in the hands of a deeply dedicated, compassionate, 
            and experienced team—committed to providing exceptional care.
          </p>

          {/* صور الأشخاص مع حركة تكبير خفيفة */}
          <motion.div
            variants={imageReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center mt-4"
          >
            <div className="grid gap-5">
              <div className="flex relative">
                <div className="w-11 h-11"><img src={person1} alt="" /></div>
                <div className="w-11 h-11 absolute left-9 z-10"><img src={person2} alt="" /></div>
                <div className="w-11 h-11 absolute left-18 z-20"><img src={person3} alt="" /></div>
                <div className="w-11 h-11 absolute left-27 z-30"><img src={person4} alt="" /></div>
                <div className="w-11 h-11 absolute left-36 z-40"><img src={person5} alt="" /></div>
              </div>
              <p>Over 2,000 Satisfied Families</p>
            </div>
          </motion.div>

          {/* صورة السهم - تظهر مع حركة تكبير */}
          <motion.div
            variants={imageReveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute -right-5 -bottom-12.5 max-[991px]:hidden"
          >
            <img src={arrowImg} alt="" />
          </motion.div>
        </motion.div>

        {/* الجانب الأيمن: الكاردات */}
        <div className="relative">
          {/* الصورة الخلفية الدائرية */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="absolute top-1 right-0 z-0 max-[991px]:w-32 max-[991px]:-top-10 max-[991px]:-right-8 max-[767px]:-top-10 max-[767px]:-right-8 max-[478px]:-top-10 max-[478px]:-right-8"
          >
            <img src={cercleImg2} alt="" />
          </motion.div>

          {/* شبكة الكاردات مع ظهور متتابع */}
          <div className="relative min-[991px]:mt-12 grid grid-cols-2 gap-7 z-10 max-[478px]:grid-cols-1 max-[478px]:gap-4">
            {[
              { bg: "bg-background-purple-700", value: "92+", text: "Trusted Nursing Professionals for Your Loved Ones", textColor: "text-white" },
              { bg: "bg-background-yellow-400", value: "2K+", text: "Proudly Serving 2,000+ Satisfied Patients with Compassionate Support", textColor: "" },
              { bg: "bg-background-blue-300", value: "120+", text: "Building a Strong Community of Caring Volunteers", textColor: "" },
              { bg: "bg-background-teal-600", value: "300+", text: "Trusted by Hundreds of Families and Clients Across the Region", textColor: "text-white" }
            ].map((card, index) => (
              <motion.div
                key={index}
                variants={fadeInScale}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`${card.bg} p-6 rounded-[10px]`}
              >
                <div className={`text-[45px] arapey-font ${card.textColor}`}>{card.value}</div>
                <p className={card.textColor}>{card.text}</p>
              </motion.div>
            ))}

            {/* الصورة الدوارة في المنتصف */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none max-[478px]:hidden"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              animate={{ rotate: 360 }}
              style={{ originX: "50%", originY: "50%" }}
            >
              <motion.img
                src={cercleImg}
                alt=""
                className="w-25 md:w-32"
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 20,
                  ease: "linear"
                }}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QualitySection;