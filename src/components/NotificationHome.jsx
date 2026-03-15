import { IoMdClose } from "react-icons/io";
import { useState } from "react";

const NotificationHome = ({ onClose }) => {
  const [show, setShow] = useState(true);

  if (!show) return null;

  const handleClose = () => {
    setShow(false);
    if (onClose) onClose(); // يخبر الأب لعرض الزر الثاني
  };

  return (
    <div className="fixed min-[991px]:bottom-6 min-[991px]:left-72 min-[479px]:bottom-20 min-[479px]:left-5 max-[478px]:left-[20px] max-[478px]:bottom-24 bg-white rounded-[10px] py-5 px-7 shadow-lg z-9999 max-[478px]:w-[calc(100%-40px)] min-[479px]:w-fit">

      {/* Close Button */}
      <div
        onClick={handleClose}
        className="bg-black w-7.5 h-7.5 rounded-full absolute flex justify-center items-center -top-3 -right-3 text-white cursor-pointer group"
      >
        <IoMdClose className="transition-transform duration-500 group-hover:rotate-180" />
      </div>

      <h4 className="text-black text-[18px] max-w-92.5 font-light mb-4 sm:mb-6">
        Like this template? Customize it or explore more from us.
      </h4>

      {/* حاوية الأزرار - تصبح عمودية على الشاشات الصغيرة جداً */}
      <div className="flex gap-3 flex-wrap max-[478px]:flex-col max-[478px]:gap-2">
        {/* زر MORE TEMPLATES - عرض كامل على الصغير */}
        <button className="relative overflow-hidden rounded-[23px] px-6 py-2 bg-linear-to-r from-[#4ef5a4] via-[#6af796] to-[#e5fe55] cursor-pointer group max-[478px]:w-full">
          <span className="block transition-transform duration-300 group-hover:-translate-y-[120%]">
            MORE TEMPLATES
          </span>
          <span className="absolute left-0 top-full w-full text-center transition-transform duration-300 group-hover:-translate-y-[140%]">
            MORE TEMPLATES
          </span>
        </button>

        {/* زر CUSTOMIZE - عرض كامل على الصغير */}
        <button className="relative overflow-hidden rounded-[23px] px-6 py-2 bg-black text-white cursor-pointer group max-[478px]:w-full">
          <span className="block transition-transform duration-300 group-hover:-translate-y-[120%]">
            CUSTOMIZE
          </span>
          <span className="absolute left-0 top-full w-full text-center transition-transform duration-300 group-hover:-translate-y-[140%]">
            CUSTOMIZE
          </span>
        </button>
      </div>

    </div>
  );
};

export default NotificationHome;