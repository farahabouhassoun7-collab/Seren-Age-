import { useState } from "react";
import ButtonsLeftHome from "../components/ButtonsLeftHome";
import CareSection from "../components/CareSection";
import CloserSection from "../components/CloserSection";
import ContactSection from "../components/ContactSection";
import { HeroSectionHome } from "../components/HeroSectionHome";
import NotificationHome from "../components/NotificationHome";
import PragraphSection from "../components/PragraphSection";
import ProvidersSayingSliderSec from "../components/ProvidersSayingSliderSec";
import QualitySection from "../components/QualitySection";
import SupportSlider from "../components/SupportSlider";
import VideoSection from "../components/VideoSection";
import ButtonRightHome from "../components/ButtonRightHome";

const HomePage = () => {
  // حالة ظهور الزر الثاني
  const [showSecondButton, setShowSecondButton] = useState(false);

  return (
    <>
      {/* Notification يظهر أول ما تفتح الموقع */}
      <NotificationHome onClose={() => setShowSecondButton(true)} />

      {/* الأزرار الثابتة */}
      <ButtonsLeftHome showSecondButton={showSecondButton} />
      <ButtonRightHome/>

      {/* باقي الأقسام */}
      <HeroSectionHome />
      <PragraphSection />
      <SupportSlider />
      <CareSection />
      <QualitySection />
      <VideoSection />
      <ProvidersSayingSliderSec />
      <CloserSection />
      <ContactSection />
    </>
  );
};

export default HomePage;