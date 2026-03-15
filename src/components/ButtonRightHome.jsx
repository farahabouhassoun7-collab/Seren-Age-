const ButtonRightHome = () => {
  return (
    <button
      className="fixed bottom-6 right-6 hidden min-[991px]:block overflow-hidden rounded-xl px-4 min-[991px]:px-6 min-[1200px]:px-8 py-2 min-[991px]:py-3 text-sm min-[991px]:text-base min-[1200px]:text-lg text-white cursor-pointer group z-50"
      style={{
        background: "linear-gradient(90deg, #fe2712, #ea2113 90%)"
      }}
    >
      {/* النص الأساسي */}
      <span className="block transition-transform duration-500 ease-in-out group-hover:-translate-y-[140%]">
        Unlock 40+ Templates Now
      </span>
      {/* النص الذي يظهر عند hover */}
      <span className="absolute left-8 top-full w-full text-left transition-transform duration-500 ease-in-out group-hover:-translate-y-[140%]">
        Grab It Now!
      </span>
    </button>
  );
};

export default ButtonRightHome;