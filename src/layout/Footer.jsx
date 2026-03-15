import logo from "../assets/images/footerLogoWhite.svg"
import Button from "../components/Button";
import SplitText from "../components/SplitText";
import { FaInstagram } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import "./FooterStyle.css";
import { useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  const isServicesPage = location.pathname === '/services'; // تحقق إذا كنا في صفحة الخدمات

  const getBgColor = () => {
    return isServicesPage ? 'var(--color-background-cream-100)' : 'var(--color-background-teal-900)';
  };

  return (
    <section 
      className={`footer-section ${isServicesPage ? 'footer-light' : ''}`} 
      style={{ backgroundColor: getBgColor() }}
    >
      <div className="footer-container">

        {/* ================= TOP CONTENT ================= */}
        <div className="footer-content">

          {/* LEFT SIDE */}
          <div className="footer-left">
            <div className="footer-logo">
              <img src={logo} alt="logoFooter" />
            </div>
            <p className="footer-text">
              ©SerenAge offers compassionate, personalized adult care services
              that bring comfort, dignity, and connection to every stage of aging.
            </p>
            <div className="footer-social">
              <div className="icon-wrapper"><FaInstagram className="icon-footer"/></div>
              <div className="icon-wrapper"><FaFacebookF className="icon-footer"/></div>
              <div className="icon-wrapper"><FaTwitter className="icon-footer"/></div>
              <div className="icon-wrapper"><FaLinkedin className="icon-footer"/></div>
            </div>
            <div className="footer-button">
              <Button text="BUY TEMPLATE" variant="primary"/>
            </div>
          </div>

          {/* NAVS */}
          <div className="footer-navs">
            {/* NAV 1 */}
            <nav className="footer-nav">
              <h4>Main Pages</h4>
              <div className="text-nav cursor-pointer group"><SplitText text="Home V1" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Home V2" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Home V3" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="About V1" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="About V2" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="About V3" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Services V1" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Services V2" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Services V3" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Services Details" hover={true} /></div>
            </nav>

            {/* NAV 2 */}
            <nav className="footer-nav">
              <h4>Other Pages</h4>
              <div className="text-nav cursor-pointer group"><SplitText text="Blogs" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Blog Details" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Pricing" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Pricing Details" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Contact" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Career Details" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="FAQ" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Checkout" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="404" hover={true} /></div>
            </nav>

            {/* NAV 3 */}
            <nav className="footer-nav footer-nav-template">
              <h4>Template</h4>
              <div className="text-nav cursor-pointer group"><SplitText text="Style Guide" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="Licenses" hover={true} /></div>
              <div className="text-nav cursor-pointer group"><SplitText text="ChangeLog" hover={true} /></div>
            </nav>
          </div>
        </div>

        {/* ================= DASH LINE ================= */}
        <div className="footer-divider"></div>

        {/* ================= COPYRIGHT ================= */}
        <div className="footer-bottom">
          <p>© All rights reserved. Flowfye.</p>
          <p>Powered by Webflow</p>
        </div>

      </div>
    </section>
  );
};

export default Footer;