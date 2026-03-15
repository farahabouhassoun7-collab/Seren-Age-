import SplitText from "./SplitText";

const Button = ({ text, onClick, variant = "primary" }) => {
  const variants = {
    primary: {
      bg: "bg-background-purple-600",
      border: "border-background-purple-600 border-2",
      shadow: "shadow-[0_4px_0_0_rgba(181,73,201,1)]",
      textColor: "text-white",
    },
    secondary: {
      bg: "bg-background-teal-700",
      border: "border-background-cream-100 border",
      shadow: "shadow-[0_4px_0_0_rgba(32,82,76,1)]",
      textColor: "text-white",
    },
     third: {
      bg: "bg-background-gray-100",
      border: "border-background-cream-100 border",
      shadow: "shadow-[0_4px_0_0_rgba(130,130,130,0.7)]",
      textColor: "text-background-teal-800",
    },
    
  };

  const style = variants[variant];

  return (
    <button
      onClick={onClick}
      className={`relative ${style.bg} ${style.textColor} cursor-pointer rounded-full ${style.border} px-8 py-3 text-[16px] font-medium max-[480px]:w-full overflow-hidden group transition-all duration-200 ${style.shadow} hover:shadow-none hover:translate-y-1`}
    >
      <SplitText text={text} hover />
    </button>
  );
};

export default Button;
