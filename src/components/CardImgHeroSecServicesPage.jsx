import { GoArrowRight } from "react-icons/go";

const CardImgHeroSecServicesPage = ({ img, text1, text2 }) => {
  return (
    <div className="group cursor-pointer relative overflow-hidden rounded-lg">
      {/* الصورة مع تأثير scale عند الهوفر */}
      <img
        src={img}
        alt={text1}
        className="w-full h-auto transition-transform duration-300 group-hover:scale-110"
      />

      {/* النص الأول مع ظل أسود أقوى بكثير */}
      <div
        className="absolute bottom-4 left-4 text-white font-bold text-xl transition-transform duration-300 group-hover:-translate-y-28" // تم زيادة الرفع من 20 إلى 28
        style={{ textShadow: '4px 4px 10px rgba(0,0,0,1), 0 0 8px rgba(0,0,0,0.8)' }} // ظل أقوى + ظل خفيف حول النص
      >
        {text1}
      </div>

      {/* النص الثاني وزر APPLY NOW (يظهران فقط عند الهوفر) */}
      <div className="absolute bottom-4 left-4 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        <div className="space-y-2">
          {/* النص الثاني مع ظل أسود أقوى */}
          <p
            className="text-white text-[18px] font-[400]"
            style={{ textShadow: '4px 4px 10px rgba(0,0,0,1), 0 0 8px rgba(0,0,0,0.8)' }} // نفس الظل القوي
          >
            {text2}
          </p>
          <div className="flex gap-2.5 cursor-pointer items-center text-white">
            APPLY NOW
            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center">
              <GoArrowRight />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardImgHeroSecServicesPage;