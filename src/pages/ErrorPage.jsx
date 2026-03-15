import errorImg from "../assets/images/errorImg.svg";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ErrorPage = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  // تعريف حركة النصوص (من الأسفل مع تلاشي)
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="w-full py-12 px-4 md:py-20 md:px-6 bg-background-cream-100">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center mt-10 md:mt-20">
        {/* الصورة */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md md:max-w-lg lg:max-w-xl"
        >
          <img 
            src={errorImg} 
            alt="Error illustration" 
            className="w-full h-auto"
          />
        </motion.div>

        {/* النصوص */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 md:mt-7 text-center"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl arapey-font font-semibold text-background-teal-900 leading-tight">
            We lost that page...
          </h2>
          <p className="mt-4 text-lg sm:text-xl md:text-2xl lg:text-3xl font-normal text-background-teal-900 max-w-2xl mx-auto px-4">
            Hmmmm... I couldn't find that page. It's just me playing the guitar :)
          </p>
        </motion.div>

        {/* الزر */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 md:mt-8 w-full flex justify-center"
        >
          <Button
            text="Back To The HomePage"
            variant="primary"
            onClick={handleGoHome}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ErrorPage;