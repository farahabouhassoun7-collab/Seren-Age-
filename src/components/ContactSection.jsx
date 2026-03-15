import imgRose from "../assets/images/imgRose.svg";
import contactSecImg from "../assets/images/contactSecImg.png";
import backgroundImgContactSec from "../assets/images/backgroundImgContactSec.svg";
import animationImgContactSec from "../assets/images/animationImgContactSec.svg";
import Button from "./Button";
import { motion } from "framer-motion";

const ContactSection = () => {
  // حركة النصوص (من الأسفل مع تلاشي)
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  // حركة الصور (تكبير خفيف مع تلاشي)
  const imageReveal = {
    hidden: { opacity: 0, scale: 0.9 },
    show: { opacity: 1, scale: 1 }
  };

  return (
    <section className="w-full pb-20 bg-background-cream-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* الخط العلوي */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="h-[0.5px] w-full bg-background-gray-400 min-[767px]:mb-28 min-[478px]:mb-20"
        ></motion.div>

        <div className="flex min-[991px]:gap-32 max-[990px]:flex-col">
          {/* الجزء الأيسر (النصوص والصورة) */}
          <div className="grid gap-3">
            {/* الهيدر مع الوردة والنص */}
            <motion.div
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="grid gap-1"
            >
              <div className="flex gap-2">
                <div className="mt-1.5">
                  <img className="mb-0.5" src={imgRose} alt="imgRose" />
                </div>
                <h4 className="arapey-font text-[20px] font-medium text-background-teal-900">
                  WE ARE ALWAYS CLOSE
                </h4>
              </div>

              <h2
                className="arapey-font 
                text-[60px] leading-17 text-background-teal-800 max-w-175
                max-[1200px]:text-[50px] max-[1200px]:leading-[1.3] 
                max-[991px]:text-[40px] max-[991px]:leading-14
                max-[767px]:text-[32px] max-[767px]:leading-10
                max-[560px]:text-[28px] max-[560px]:leading-9"
              >
                We Deliver the Highest Quality In-Home Care
              </h2>
            </motion.div>

            {/* الصورة الثابتة مع الخلفية */}
            <motion.div
              variants={imageReveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative min-[991px]:mt-7"
            >
              <div className="rounded-[7px] overflow-hidden">
                <div className="relative overflow-hidden">
                  <img src={backgroundImgContactSec} alt="" />
                  <div className="absolute inset-0">
                    <img src={contactSecImg} alt="" />
                  </div>
                </div>
              </div>

              {/* الصورة المتحركة */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="absolute z-10 -top-1.5 -right-12 max-[990px]:-right-5"
              >
                <motion.img
                  src={animationImgContactSec}
                  alt=""
                  className="w-full"
                  animate={{ y: [-15, 0, -15] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* الجزء الأيمن (نموذج الاتصال) */}
          <motion.div
            variants={fadeUpSlow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-background-blue-300 rounded-[15px] py-9 px-12 grid gap-4 max-[990px]:mt-14 max-[560px]:px-6"
          >
            {/* رأس النموذج */}
            <div className="flex gap-2">
              <div className="mt-2">
                <img className="mb-0.5" src={imgRose} alt="imgRose" />
              </div>
              <h4 className="arapey-font text-[20px] font-medium text-background-teal-900">
                Appointment
              </h4>
            </div>

            <h2 className="arapey-font text-background-teal-800 text-[35px] leading-10 max-[560px]:text-[28px]">
              Online Booking for Appointment
            </h2>

            {/* حقول النموذج مع ظهور متتابع */}
            {[
              { type: "text", placeholder: "Your Name", name: "name" },
              { type: "email", placeholder: "Your Email", name: "email" }
            ].map((field, index) => (
              <motion.div
                key={field.name}
                variants={fadeUpSlow}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="bg-background-cream-100 py-3 px-4 rounded-[27px] w-full"
              >
                <input
                  className="focus:outline-none w-full"
                  type={field.type}
                  placeholder={field.placeholder}
                  required
                />
              </motion.div>
            ))}

            {/* حقول التاريخ والوقت */}
            <motion.div
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="flex gap-4 max-[560px]:flex-col"
            >
              <div className="bg-background-cream-100 py-3 px-4 rounded-[27px] flex-1">
                <input className="focus:outline-none w-full" type="date" />
              </div>
              <div className="bg-background-cream-100 py-3 px-4 rounded-[27px] flex-1">
                <input className="focus:outline-none w-full" type="time" step="1" />
              </div>
            </motion.div>

            {/* حقل الرسالة */}
            <motion.div
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
            >
              <textarea
                className="bg-background-cream-100 py-3 px-4 rounded-[20px] w-full focus:outline-none"
                placeholder="Message"
                rows={4}
              ></textarea>
            </motion.div>

            {/* زر الإرسال */}
            <motion.div
              variants={fadeUpSlow}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <Button text="Make An Enquiry" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;