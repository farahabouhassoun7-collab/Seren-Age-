import SplitText from "./SplitText";

const ButtonCloserSec = ({ text, onClick,  }) => {
  

  return (
    <button
      onClick={onClick}
      className=" cursor-pointer shadow-[0_4px_0_0_rgba(204,204,204,1)] uppercase text-background-teal-800 border-background-cream-100 border bg-background-gray-100 rounded-full  px-8 py-3 text-[16px] font-medium overflow-hidden w-full group transition-all duration-200  hover:shadow-none hover:translate-y-1"
    >
      <SplitText text={text} hover />
    </button>
  );
};

export default ButtonCloserSec;
