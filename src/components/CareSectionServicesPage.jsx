import { useState } from "react";
import { motion } from "framer-motion";
import backgroundImgContactSec from "../assets/images/backgroundImgContactSec.svg";
import servicesCareSec from "../assets/images/servicesCareSec.webp";
import servicesSecShape from "../assets/images/servicesSecShape.svg";
import whiteFlowerAnimation from "../assets/images/white-flower-animation.svg";
import imgRose from "../assets/images/imgRose.svg";
import servicesv1infoicon1 from "../assets/images/services-v1_info_icon-1.svg";
import supporticon from "../assets/images/support-icon.svg";
import residenticon from "../assets/images/resident-icon.svg";
import Button from "./Button";

const CareSectionServicesPage = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const items = [
    {
      icon: servicesv1infoicon1,
      title: "Online Care for Nursing Staff 24/7",
      fullDesc: "Our 24/7 online care ensures nursing staff are always available for any concerns or emergencies, providing peace of mind for residents and families. This support offers immediate assistance, whether for medical queries or companionship, ensuring help is just a click away."
    },
    {
      icon: supporticon,
      title: "Our Best Quality Support",
      fullDesc: "Our support ensures personalized care, addressing both medical and emotional needs, creating a nurturing environment where residents feel valued. We offer tailored assistance that adapts to changing requirements, ensuring continuity and comfort."
    },
    {
      icon: residenticon,
      title: "Resident Care",
      fullDesc: "At SerenAge, Resident Care focuses on a home-like setting, ensuring safety, comfort, and engagement. We offer personalized care plans tailored to each resident's preferences and health needs, promoting independence and well-being."
    }
  ];

  // حركة النصوص (من الأسفل مع تلاشي)
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="w-full py-20 px-4 bg-background-cream-100">
      <div className="max-w-7xl mx-auto">
        {/* الخط الفاصل */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="h-[0.7px] w-full bg-background-gray-400 mb-16"
        ></motion.div>

        {/* Grid مع عمود واحد تحت 992px */}
        <div className="grid grid-cols-1 min-[992px]:grid-cols-2 gap-20 items-start">
          {/* ===== الجانب الأيسر: الصور ===== */}
      
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full h-125 sm:h-137.5 md:h-150 lg:h-175 bg-cover bg-center rounded-lg  overflow-hidden"
          style={{ backgroundImage: `url(${backgroundImgContactSec})` }}
        >
          {/* حاوية الدائري والصور المرتبطة به */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-80 h-80 sm:w-96 sm:h-96 md:w-md md:h-112 lg:w-md lg:h-112">
              {/* الدائري */}
              <div className="absolute inset-0 rounded-full overflow-hidden z-10">
                <img
                  src={servicesCareSec}
                  alt="Care"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* whiteFlowerAnimation - أعلى يمين الدائري، خلفه */}
              <img
                src={whiteFlowerAnimation}
                alt="Flower Animation"
                className="absolute 
                min-[1190px]:w-62.5 min-[1190px]:h-62.5 min-[1190px]:-top-10 min-[1190px]:-right-10
                min-[1000px]:w-47.5  min-[1000px]:h-47.5  min-[1000px]:-top-9 min-[1000px]:-right-2
                min-[992px]:w-37.5 min-[192px]:h-37.5 min-[192px]:-top-9 min-[192px]:-right-10
                min-[778px]:w-62.5 min-[778px]:h-62.5 min-[778px]:-top-9 min-[778px]:-right-9
                min-[478px]:w-47.5 min-[478px]:h-47.5 min-[478px]:-top-7 min-[478px]:-right-9
                max-[477px]:w-45] max-[477px]:h-45 max-[477px]:top-0 max-[477px]:-right-2
                 object-contain z-0"
              />

              {/* servicesSecShape - أسفل يسار الدائري، أمامه */}
              <img
                src={servicesSecShape}
                alt="Shape"
                className="absolute -bottom-6 -left-6 sm:-bottom-8 sm:-left-8 md:-bottom-10 md:-left-10 lg:-bottom-12 lg:-left-5 w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 lg:w-[150px] lg:h-[150px] object-contain z-20"
              />
            </div>
          </div>
        </motion.div>

          {/* ===== الجانب الأيمن: النصوص ===== */}
          <div className="mt-12 lg:mt-0">
            <motion.div
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex gap-2.5 items-center mb-4"
            >
              <img src={imgRose} alt="Rose" />
              <h4 className="uppercase text-[14px] font-[450] text-teal-900">
                Thoughtful care for every need
              </h4>
            </motion.div>

            <motion.h2
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="arapey-font text-[60px] leading-17 text-teal-800 max-w-175
                           max-[1200px]:text-[50px] max-[1200px]:leading-[1.3] 
                           max-[991px]:text-[40px] max-[991px]:leading-14
                           max-[767px]:text-[32px] max-[767px]:leading-10
                           max-[560px]:text-[28px] max-[560px]:leading-9 mb-8"
            >
              Care that Your Loved Ones Deserve
            </motion.h2>

            <motion.p
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-teal-800 max-w-2xl mb-8"
            >
              Choosing SerenAge means placing your loved ones in the hands of a deeply dedicated, compassionate, and experienced team—committed to providing exceptional care.
            </motion.p>

            {/* قائمة العناصر القابلة للنقر */}
            <div className="space-y-4">
              {items.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeUpSlow}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  className="border-b border-gray-300 pb-4"
                >
                  <div
                    className="flex items-center gap-4 cursor-pointer"
                    onClick={() => toggleItem(index)}
                  >
                    <img src={item.icon} alt="" className="w-12 h-12" />
                    <p className="font-semibold text-teal-900 text-lg">{item.title}</p>
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      openIndex === index ? "max-h-96 mt-3" : "max-h-0"
                    }`}
                  >
                    <p className="text-teal-700 pl-16">{item.fullDesc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="mt-12"
            >
              <Button text="MAKE AN ENQUIRY" variant="primary" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareSectionServicesPage;