import { motion } from "framer-motion";
import imgRose from "../assets/images/imgRose.svg";
import img1ServicesHero from "../assets/images/img1ServicesHero.webp";
import img2ServicesHero from "../assets/images/img2ServicesHero.webp";
import img3ServicesHero from "../assets/images/img3ServicesHero.webp";
import img4ServicesHero from "../assets/images/img4ServicesHero.webp";
import img5ServicesHero from "../assets/images/img5ServicesHero.webp";
import img6ServicesHero from "../assets/images/img6ServicesHero.webp";
import CardImgHeroSecServicesPage from "./CardImgHeroSecServicesPage";

const HeroSecServicesPage = () => {
  const cards = [
    { img: img1ServicesHero, text1: "Companionship", text2: "Dedicated caregivers offering daily support with warmth and respect." },
    { img: img2ServicesHero, text1: "Assistance", text2: "Dedicated caregivers offering daily support with warmth and respect." },
    { img: img3ServicesHero, text1: "Support", text2: "Dedicated caregivers offering daily support with warmth and respect." },
    { img: img4ServicesHero, text1: "Caregiving", text2: "Dedicated caregivers offering daily support with warmth and respect." },
    { img: img5ServicesHero, text1: "Guidance", text2: "Dedicated caregivers offering daily support with warmth and respect." },
    { img: img6ServicesHero, text1: "Therapy", text2: "Dedicated caregivers offering daily support with warmth and respect." },
  ];

  // حركة النصوص والكروت من الأسفل مع تلاشي
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="w-full py-10 px-4 bg-background-cream-100">
      <div className="max-w-7xl mx-auto mt-36">
        {/* العنوان والوصف */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex gap-2.5 items-center mb-4"
        >
          <img src={imgRose} alt="Rose" />
          <h4 className="uppercase text-[14px] font-[450] text-teal-900">
            WE ARE ALWAYS CLOSE
          </h4>
        </motion.div>

        <motion.h2
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="arapey-font text-[60px] leading-17 text-teal-800 max-w-175
                     max-[1200px]:text-[50px] max-[1200px]:leading-[1.3] 
                     max-[991px]:text-[40px] max-[991px]:leading-14
                     max-[767px]:text-[32px] max-[767px]:leading-10
                     max-[560px]:text-[28px] max-[560px]:leading-9 mb-8"
        >
          We provide high quality care services
        </motion.h2>

        {/* شبكة الكروت */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <motion.div
              key={index}
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
            >
              <CardImgHeroSecServicesPage
                img={card.img}
                text1={card.text1}
                text2={card.text2}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSecServicesPage;