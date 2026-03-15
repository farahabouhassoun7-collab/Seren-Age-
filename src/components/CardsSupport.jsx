import { FaArrowRight } from "react-icons/fa";

export const CardsSupport = ({ img1, img2, text }) => {
  return (
    <div className="support-card">
      <div className="support-card-image-wrapper">
        {/* الصورة الأساسية */}
        <img
          src={img1}
          alt={text}
          className="support-card-image"
        />
        {/* الصورة الثانية فوق الأولى */}
        {img2 && (
          <img
            src={img2}
            alt=""
            className="support-card-image-layer"
          />
        )}

        {/* المحتوى فوق الصور */}
        <div className="support-card-content">
          <h3 className="support-card-text">{text}</h3>
          <button className="support-card-arrow">
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};