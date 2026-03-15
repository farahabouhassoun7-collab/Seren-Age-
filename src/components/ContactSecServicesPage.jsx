import { motion } from "framer-motion";
import imgRose from "../assets/images/imgRose.svg";
import Button from "./Button";
import backgroundContactServices from "../assets/images/backgroundContactServices.webp";

export const ContactSecServicesPage = () => {
  // حركة النصوص (من الأسفل مع تلاشي)
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section
      className="relative w-full py-10 md:py-20 px-4 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${backgroundContactServices})`,
      }}
    >
      {/* Overlay داكن لتغميق الصورة (يمكن تعديل الشفافية) */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* المحتوى فوق الخلفية */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {/* الجانب الأيسر: العنوان - يظهر أولاً على الموبايل */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-white text-center lg:text-left mt-10 lg:mt-72"
        >
          <h2 className="arapey-font text-3xl sm:text-4xl md:text-5xl lg:text-[55px] leading-tight font-semibold max-w-2xl lg:max-w-xl mx-auto lg:mx-0">
            We Deliver the Highest Quality In-Home Care
          </h2>
        </motion.div>

        {/* الجانب الأيمن: نموذج الاتصال - يظهر تحت العنوان على الموبايل */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }} // تأخير بسيط للنموذج
          className="bg-white rounded-[15px] py-8 px-6 md:py-9 md:px-8 lg:px-12 grid gap-4 w-full max-w-2xl lg:max-w-none mx-auto"
        >
          {/* رأس النموذج */}
          <div className="flex gap-2 items-center">
            <img className="w-5 h-5" src={imgRose} alt="imgRose" />
            <h4 className="arapey-font text-lg md:text-xl font-medium text-background-teal-900">
              Appointment
            </h4>
          </div>

          <h2 className="arapey-font text-background-teal-800 text-2xl md:text-3xl lg:text-[35px] leading-snug">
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
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-background-cream-100 py-3 px-4 rounded-[27px] w-full"
            >
              <input
                className="focus:outline-none w-full bg-transparent"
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
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <div className="bg-background-cream-100 py-3 px-4 rounded-[27px] flex-1">
              <input className="focus:outline-none w-full bg-transparent" type="date" />
            </div>
            <div className="bg-background-cream-100 py-3 px-4 rounded-[27px] flex-1">
              <input className="focus:outline-none w-full bg-transparent" type="time" step="1" />
            </div>
          </motion.div>

          {/* حقل الرسالة */}
          <motion.div
            variants={fadeUpSlow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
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
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Button text="Make An Enquiry" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};