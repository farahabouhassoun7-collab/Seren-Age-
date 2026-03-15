import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/images/logoHeader.svg";
import SplitText from "../components/SplitText";

/* ================= Arrow Icon ================= */
const ArrowIcon = ({ className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="none"
    className={className}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.1703 12.9673C10.0202 13.1174 9.81668 13.2017 9.60445 13.2017C9.39223 13.2017 9.18869 13.1174 9.0386 12.9673L4.51094 8.43967C4.3582 8.28693 4.27242 8.07978 4.27242 7.86377C4.27242 7.64776 4.3582 7.44061 4.51094 7.28787C4.66368 7.13513 4.87083 7.04935 5.08684 7.04935C5.30285 7.04935 5.51 7.13513 5.66274 7.28787L9.60445 11.2296L13.5462 7.28787C13.6989 7.13513 13.9061 7.04935 14.1221 7.04935C14.3381 7.04935 14.5452 7.13513 14.698 7.28787C14.8507 7.44061 14.9365 7.64776 14.9365 7.86377C14.9365 8.07978 14.8507 8.28693 14.698 8.43967L10.1703 12.9673Z"
      fill="currentColor"
    />
  </svg>
);

/* ================= Animated Button ================= */
const AnimatedButton = ({ text }) => (
  <button className="relative bg-background-teal-900 text-white cursor-pointer rounded-4xl py-3 px-8 text-sm font-medium overflow-hidden group whitespace-nowrap">
    <SplitText text={text} hover />
  </button>
);

/* ================= Header ================= */
const Header = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleMobileLinkClick = () => setMobileMenuOpen(false);

  // دوال التنقل
  const goToHome = () => navigate('/');
  const goToAbout = () => navigate('/about');
  const goToServices = () => navigate('/services');
  const goToBlogs = () => navigate('/blogs');
  const goToBlogDetails = () => navigate('/blog-details');
  const goToContact = () => navigate('/contact');
  const goToPricing = () => navigate('/pricing');
  const goToProducts = () => navigate('/products');
  const goToProductDetails = () => navigate('/product-details');
  const goToCareerDetails = () => navigate('/career-details');
  const goToServicesDetails = () => navigate('/services-details');
  const goToFaq = () => navigate('/faq');
  const goToCheckout = () => navigate('/checkout');
  const goToPrivacyPolicy = () => navigate('/privacy-policy');
  const goTo404 = () => navigate('/404');
  const goToMoreTemplates = () => window.open('https://webflow.com/templates', '_blank');

  return (
    <>
      {/* Header */}
      <div className="fixed top-6 left-0 right-0 z-9999 px-4 md:px-6">
        <div className="max-w-7xl mx-auto rounded-[40px] bg-background-gray-300 py-3 md:py-4 px-4 md:px-6 overflow-visible">
          <div className="relative flex items-center justify-between pointer-events-auto">

            {/* LOGO */}
            <div className="lg:absolute lg:left-1/2 lg:-translate-x-1/2 shrink-0">
              <img src={logo} alt="logo" className="h-6 md:h-8" />
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">

              {/* Home Dropdown */}
              <DropdownMenu
                title="Home"
                openDropdown={openDropdown}
                toggleDropdown={toggleDropdown}
                items={[
                  { text: 'Home V1', onClick: goToHome },
                  { text: 'Home V2', onClick: goToHome },
                  { text: 'Home V3', onClick: goToHome },
                ]}
              />

              {/* About Dropdown */}
              <DropdownMenu
                title="About"
                openDropdown={openDropdown}
                toggleDropdown={toggleDropdown}
                items={[
                  { text: 'About V1', onClick: goToAbout },
                  { text: 'About V2', onClick: goToAbout },
                  { text: 'About V3', onClick: goToAbout },
                ]}
              />

              {/* Service Dropdown */}
              <DropdownMenu
                title="Service"
                openDropdown={openDropdown}
                toggleDropdown={toggleDropdown}
                items={[
                  { text: 'Service V1', onClick: goToServices },
                  { text: 'Service V2', onClick: goToServices },
                  { text: 'Service V3', onClick: goToServices },
                ]}
              />

              {/* Pages Mega Menu */}
              <PagesMegaMenu
                openDropdown={openDropdown}
                toggleDropdown={toggleDropdown}
                navigateFunctions={{
                  goToHome, goToAbout, goToServices, goToBlogs, goToBlogDetails,
                  goToContact, goToPricing, goToProducts, goToProductDetails,
                  goToCareerDetails, goToServicesDetails, goToFaq, goToCheckout,
                  goToPrivacyPolicy, goTo404, goToMoreTemplates
                }}
              />

            </nav>

            {/* Right Side */}
            <div className="flex items-center gap-2 md:gap-4 lg:gap-6 ml-auto">
              <p className="cursor-pointer text-sm md:text-base font-medium whitespace-nowrap">Cart (0)</p>
              <div className="hidden md:block">
                <AnimatedButton text="BUY TEMPLATE" />
              </div>

              {/* Hamburger */}
              <button
                className="lg:hidden flex flex-col gap-1.5 w-6 cursor-pointer relative shrink-0 z-50"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {!mobileMenuOpen ? (
                  <>
                    <span className="w-full h-0.5 bg-text-gray-700"></span>
                    <span className="w-full h-0.5 bg-text-gray-700"></span>
                    <span className="w-full h-0.5 bg-text-gray-700"></span>
                  </>
                ) : (
                  <>
                    <span className="w-full h-0.5 bg-text-gray-700 absolute top-1/2 rotate-45"></span>
                    <span className="w-full h-0.5 bg-text-gray-700 absolute top-1/2 -rotate-45"></span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        open={mobileMenuOpen}
        openDropdown={openDropdown}
        toggleDropdown={toggleDropdown}
        handleMobileLinkClick={handleMobileLinkClick}
        navigateFunctions={{
          goToHome, goToAbout, goToServices, goToBlogs, goToBlogDetails,
          goToContact, goToPricing, goToProducts, goToProductDetails,
          goToCareerDetails, goToServicesDetails, goToFaq, goToCheckout,
          goToPrivacyPolicy, goTo404
        }}
      />
    </>
  );
};

/* ================= Reusable Dropdown ================= */
const DropdownMenu = ({ title, openDropdown, toggleDropdown, items }) => (
  <div className="relative">
    <div
      className="flex items-center gap-2 cursor-pointer group"
      onClick={() => toggleDropdown(title.toLowerCase())}
    >
      <h4 className="text-text-gray-700 group-hover:text-background-purple-600 transition-colors whitespace-nowrap">
        {title}
      </h4>
      <ArrowIcon className="w-4 h-4 text-text-gray-700 group-hover:text-background-purple-600 transition-colors" />
    </div>
    {openDropdown === title.toLowerCase() && (
      <div className="absolute top-full left-0 py-4 px-7 bg-white border border-gray-300 rounded-lg mt-2 whitespace-nowrap z-50 pointer-events-auto">
        {items.map((item, index) => (
          <div key={index} className="mt-2 text-black cursor-pointer group">
            <SplitText text={item.text} hover onClick={item.onClick} />
          </div>
        ))}
      </div>
    )}
  </div>
);

/* ================= Pages Mega Menu ================= */
const PagesMegaMenu = ({ openDropdown, toggleDropdown, navigateFunctions }) => (
  <div className="relative">
    <div
      className="flex items-center gap-2 cursor-pointer group"
      onClick={() => toggleDropdown('pages')}
    >
      <h4 className="text-text-gray-700 group-hover:text-background-purple-600 transition-colors whitespace-nowrap">
        Pages
      </h4>
      <ArrowIcon className="w-4 h-4 text-text-gray-700 group-hover:text-background-purple-600 transition-colors" />
    </div>

    {openDropdown === "pages" && (
     <div className="absolute top-full left-0 mt-2 bg-white border border-gray-300 rounded-[7px] shadow-xl min-w-137.5 z-50 pointer-events-auto">
  <div className="p-5">
    <div className="grid grid-cols-3 gap-x-2">

      {/* COLUMN 1 */}
      <div className="space-y-3 min-w-35">
        <div className="cursor-pointer group">
          <SplitText text="Home V1" hover onClick={navigateFunctions.goToHome} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Home V2" hover onClick={navigateFunctions.goToHome} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Home V3" hover onClick={navigateFunctions.goToHome} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="About V1" hover onClick={navigateFunctions.goToAbout} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="About V2" hover onClick={navigateFunctions.goToAbout} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="About V3" hover onClick={navigateFunctions.goToAbout} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Services V1" hover onClick={navigateFunctions.goToServices} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Services V2" hover onClick={navigateFunctions.goToServices} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Services V3" hover onClick={navigateFunctions.goToServices} />
        </div>
      </div>

      {/* COLUMN 2 */}
      <div className="space-y-3">
        <div className="cursor-pointer group">
          <SplitText text="Blogs" hover onClick={navigateFunctions.goToBlogs} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Blog Details" hover onClick={navigateFunctions.goToBlogDetails} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Contact" hover onClick={navigateFunctions.goToContact} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Pricing" hover onClick={navigateFunctions.goToPricing} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Products" hover onClick={navigateFunctions.goToProducts} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Product Details" hover onClick={navigateFunctions.goToProductDetails} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Career Details" hover onClick={navigateFunctions.goToCareerDetails} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Services Details" hover onClick={navigateFunctions.goToServicesDetails} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="FAQ" hover onClick={navigateFunctions.goToFaq} />
        </div>
      </div>

      {/* COLUMN 3 */}
      <div className="space-y-3 min-w-35">
        <div className="cursor-pointer group">
          <SplitText text="Checkout" hover onClick={navigateFunctions.goToCheckout} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="Privacy Policy" hover onClick={navigateFunctions.goToPrivacyPolicy} />
        </div>
        <div className="cursor-pointer group">
          <SplitText text="404" hover onClick={navigateFunctions.goTo404} />
        </div>

        <p
          className="font-semibold cursor-pointer hover:text-background-purple-600 transition-colors max-w-30"
          onClick={navigateFunctions.goToMoreTemplates}
        >
          More Webflow Templates
        </p>
      </div>

    </div>
  </div>

  {/* FOOTER */}
  <div className="px-5 py-4 flex items-center justify-between border-t border-gray-200">
    <p className="text-sm text-gray-600">
      © Made By{" "}
      <a href="#" className="underline hover:text-background-purple-600 transition-colors">
        Flowfye
      </a>{" "}
      - Powered By{" "}
      <a href="#" className="underline hover:text-background-purple-600 transition-colors">
        Webflow
      </a>
    </p>
  </div>
</div>
    )}
  </div>
);

/* ================= Mobile Menu Component ================= */
const MobileMenu = ({ open, openDropdown, toggleDropdown, handleMobileLinkClick, navigateFunctions }) => (
  <div
    className={`lg:hidden fixed inset-0 bg-background-cream-100 z-[1000] overflow-y-auto transition-transform duration-300 ease-in-out ${
      open ? 'translate-y-0' : '-translate-y-full'
    }`}
    style={{ paddingTop: '100px' }}
  >
    <div className="max-w-7xl mx-auto px-6 py-6 pointer-events-auto space-y-4">

      {/* HOME */}
      <div className="py-3 border-b border-gray-300">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleDropdown('home')}
        >
          <h4 className="text-text-gray-700 text-base font-normal">Home</h4>
          <ArrowIcon className={`w-5 h-5 transition-transform ${openDropdown === 'home' ? 'rotate-180' : ''}`} />
        </div>

        {openDropdown === 'home' && (
          <div className="mt-4 flex flex-col gap-3 pl-4 border-l-2 border-gray-300">
            <SplitText text="Home V1" hover onClick={()=>{navigateFunctions.goToHome();handleMobileLinkClick();}} />
            <SplitText text="Home V2" hover onClick={()=>{navigateFunctions.goToHome();handleMobileLinkClick();}} />
            <SplitText text="Home V3" hover onClick={()=>{navigateFunctions.goToHome();handleMobileLinkClick();}} />
          </div>
        )}
      </div>

      {/* ABOUT */}
      <div className="py-3 border-b border-gray-300">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleDropdown('about')}
        >
          <h4 className="text-text-gray-700 text-base font-normal">About</h4>
          <ArrowIcon className={`w-5 h-5 transition-transform ${openDropdown === 'about' ? 'rotate-180' : ''}`} />
        </div>

        {openDropdown === 'about' && (
          <div className="mt-4 flex flex-col gap-3 pl-4 border-l-2 border-gray-300">
            <SplitText text="About V1" hover onClick={()=>{navigateFunctions.goToAbout();handleMobileLinkClick();}} />
            <SplitText text="About V2" hover onClick={()=>{navigateFunctions.goToAbout();handleMobileLinkClick();}} />
            <SplitText text="About V3" hover onClick={()=>{navigateFunctions.goToAbout();handleMobileLinkClick();}} />
          </div>
        )}
      </div>

      {/* SERVICE */}
      <div className="py-3 border-b border-gray-300">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleDropdown('service')}
        >
          <h4 className="text-text-gray-700 text-base font-normal">Service</h4>
          <ArrowIcon className={`w-5 h-5 transition-transform ${openDropdown === 'service' ? 'rotate-180' : ''}`} />
        </div>

        {openDropdown === 'service' && (
          <div className="mt-4 flex flex-col gap-3 pl-4 border-l-2 border-gray-300">
            <SplitText text="Service V1" hover onClick={()=>{navigateFunctions.goToServices();handleMobileLinkClick();}} />
            <SplitText text="Service V2" hover onClick={()=>{navigateFunctions.goToServices();handleMobileLinkClick();}} />
            <SplitText text="Service V3" hover onClick={()=>{navigateFunctions.goToServices();handleMobileLinkClick();}} />
          </div>
        )}
      </div>

      {/* PAGES */}
      <div className="py-3 border-b border-gray-300">
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => toggleDropdown('pages')}
        >
          <h4 className="text-text-gray-700 text-base font-normal">Pages</h4>
          <ArrowIcon className={`w-5 h-5 transition-transform ${openDropdown === 'pages' ? 'rotate-180' : ''}`} />
        </div>

        {openDropdown === 'pages' && (
          <div className="mt-4 flex flex-col gap-3 pl-4 border-l-2 border-gray-300">

            <SplitText text="Blogs" hover onClick={()=>{navigateFunctions.goToBlogs();handleMobileLinkClick();}} />
            <SplitText text="Blog Details" hover onClick={()=>{navigateFunctions.goToBlogDetails();handleMobileLinkClick();}} />
            <SplitText text="Contact" hover onClick={()=>{navigateFunctions.goToContact();handleMobileLinkClick();}} />
            <SplitText text="Pricing" hover onClick={()=>{navigateFunctions.goToPricing();handleMobileLinkClick();}} />
            <SplitText text="Products" hover onClick={()=>{navigateFunctions.goToProducts();handleMobileLinkClick();}} />
            <SplitText text="Product Details" hover onClick={()=>{navigateFunctions.goToProductDetails();handleMobileLinkClick();}} />
            <SplitText text="Career Details" hover onClick={()=>{navigateFunctions.goToCareerDetails();handleMobileLinkClick();}} />
            <SplitText text="Services Details" hover onClick={()=>{navigateFunctions.goToServicesDetails();handleMobileLinkClick();}} />
            <SplitText text="FAQ" hover onClick={()=>{navigateFunctions.goToFaq();handleMobileLinkClick();}} />
            <SplitText text="Checkout" hover onClick={()=>{navigateFunctions.goToCheckout();handleMobileLinkClick();}} />
            <SplitText text="Privacy Policy" hover onClick={()=>{navigateFunctions.goToPrivacyPolicy();handleMobileLinkClick();}} />
            <SplitText text="404" hover onClick={()=>{navigateFunctions.goTo404();handleMobileLinkClick();}} />

          </div>
        )}
      </div>

    </div>
  </div>
);

export default Header;