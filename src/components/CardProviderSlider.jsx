const CardProviderSlider = ({ img, text, name, background }) => {
  return (
    <div className="bg-background-cream-100 flex flex-col justify-between items-start rounded-[5px] w-full h-full min-h-75 overflow-hidden">

      <div className="py-7 px-7 w-full">

        <div className="mb-5">
          <img src={img} alt="" />
        </div>

        <p className="text-background-teal-900 text-[20px] leading-7 mb-6 max-w-125">
          {text}
        </p>

      </div>

      <div
        className="arapey-font text-background-teal-800 text-[24px] w-full py-3 px-7"
        style={{ background: background }}
      >
        {name}
      </div>

    </div>
  );
};

export default CardProviderSlider;