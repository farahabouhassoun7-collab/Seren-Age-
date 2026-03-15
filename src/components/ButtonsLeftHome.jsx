import { GoArrowRight } from "react-icons/go";
import { useState, useEffect } from "react";

const AnimatedButton = ({ text, hoverText }) => {
  return (
    <button className="relative flex items-center gap-3 overflow-hidden rounded-[26px] bg-background-cream-100 px-8 py-3 text-black cursor-pointer group">

      {/* النص */}
      <span className="block relative transition-transform duration-500 ease-in-out group-hover:-translate-y-[140%]">
        {text}
      </span>
      <span className="absolute left-8 top-full w-full text-left transition-transform duration-500 ease-in-out group-hover:-translate-y-[140%]">
        {hoverText || text}
      </span>

      {/* السهم */}
      <span className="relative flex items-center transition-transform duration-500 ease-in-out group-hover:translate-x-4">
        <GoArrowRight className="absolute left-0 group-hover:opacity-0 transition-opacity duration-300" />
        <GoArrowRight className="absolute left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </span>

    </button>
  );
};

const ButtonsLeftHome = ({ showSecondButton }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (showSecondButton) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [showSecondButton]);

  return (
    <div className="fixed bottom-6 left-6 flex flex-col sm:flex-row sm:gap-4 gap-3 z-50">
      {/* الزر الأول يظهر دائمًا */}
      <AnimatedButton text="EXPLORE ALL PAGES" hoverText="EXPLORE ALL PAGES" />

      {/* الزر الثاني مع حركة انسحاب من تحت لفوق */}
      <div
        className={`transition-all duration-500 ease-in-out transform ${
          isVisible ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <AnimatedButton text="BUY NOW" hoverText="BUY NOW" />
      </div>
    </div>
  );
};

export default ButtonsLeftHome;