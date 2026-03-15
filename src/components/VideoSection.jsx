import { useRef, useState } from "react";
import { motion } from "framer-motion";
import imgRose from "../assets/images/imgRose.svg";
import stopImgVideo from "../assets/images/stopImgVideo.svg";
import continueImgVideo from "../assets/images/continueImgVideo.svg";

const VideoSection = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleToggleVideo = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }

    setIsPlaying(!isPlaying);
  };

  // تعريف حركة النصوص (من الأسفل مع تلاشي)
  const fadeUpSlow = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="bg-background-cream-100 w-full pb-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col justify-center items-center">

        {/* الخط العلوي - يظهر بحركة من الأسفل */}
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          className="h-[0.5px] w-full bg-black opacity-30 min-[991px]:mt-28 max-[767px]:mt-1 mb-28"
        ></motion.div>

        {/* النصوص */}
        <div className="flex flex-col items-start md:items-center w-full">

          {/* العنوان الفرعي مع الأيقونة */}
          <motion.div
            variants={fadeUpSlow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex gap-2.5 items-center"
          >
            <img src={imgRose} alt="" />
            <h4 className="uppercase text-[14px] font-[450] text-background-teal-900">
              Heart-Centered Care
            </h4>
          </motion.div>

          {/* العنوان الرئيسي */}
          <motion.h2
            variants={fadeUpSlow}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="
              arapey-font font-medium text-background-teal-800 mt-6
              text-left md:text-center
              text-[34px] leading-10.5
              sm:text-[40px] sm:leading-12.5
              md:text-[55px] md:leading-16
              w-full
              max-w-130
              sm:max-w-155
              md:max-w-175
            "
          >
            Building Trust Delivering Compassion
          </motion.h2>

        </div>

        {/* الفيديو (بدون حركة) */}
        <div className="relative overflow-hidden rounded-[10px] mt-11 w-full">
          <video
            ref={videoRef}
            className="w-full h-auto rounded-[10px]"
            src="https://cdn.prod.website-files.com/68884dc17cda116537a0a337/688cb0311d33e3703da8aca8_Untitled%20Video%20-%20Made%20With%20Clipchamp%201745558181772-transcode.mp4"
            autoPlay
            loop
            muted
          />

          {/* زر التحكم بالفيديو (بدون حركة) */}
          <div
            className="absolute min-[991px]:bottom-10 min-[991px]:right-12 w-20 h-20  
            max-[990px]:bottom-5 max-[990px]:right-10 
            max-[767px]:w-16 max-[767px]:h-16 max-[767px]:bottom-3 max-[767px]:right-6
            max-[448px]:w-10 max-[448px]:h-10 max-[448px]:bottom-2 max-[448px]:right-3
            rounded-full bg-background-purple-600 flex items-center justify-center cursor-pointer"
            style={{ boxShadow: "10px 10px 70px 10px #c569dae6" }}
            onClick={handleToggleVideo}
          >
            {isPlaying ? (
              <img
                src={stopImgVideo}
                alt="Stop"
                className="w-6 h-6 max-[767px]:w-4 max-[767px]:h-4 max-[448px]:w-3 max-[448px]:h-3"
              />
            ) : (
              <img
                src={continueImgVideo}
                alt="Play"
                className="w-6 h-6 max-[767px]:w-4 max-[767px]:h-4 max-[448px]:w-3 max-[448px]:h-3"
              />
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default VideoSection;