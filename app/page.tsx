import AboutSection from "./components/AboutSection";
import BlogSection from "./components/BlogSection";
import CallBackSection from "./components/CallBackSection";
import Carousel from "./components/Carousel";
import CtaMid from "./components/CtaMid";
import CtaTopSection from "./components/CtaTopSection";
import ProcessSection from "./components/ProcessSection";
import ReviewsSection from "./components/ReviewsSection";
import ServicesSection from "./components/ServicesSection";
import UsageSection from "./components/UsageSection";
import WhyChoose from "./components/WhyChoose";

export default function Home() {
  return (
    <main>
      <Carousel />
      <CtaTopSection />
      <AboutSection />
      <ServicesSection />
      <UsageSection />
      <WhyChoose />
      {/* <ReviewsSection /> */}
      <CallBackSection />
      <BlogSection />
      <CtaMid />
    </main>
  );
}