import BrandStory from '../components/BrandStory/BrandStory';
import Contact from '../components/Contact/Contact';
import FeaturedProducts from '../components/FeaturedProducts/FeaturedProducts';
import Footer from '../components/Footer/Footer';
import Gallery from '../components/Gallery/Gallery';
import Hero from '../components/Hero/Hero';
import LuxuryCollections from '../components/LuxuryCollections/LuxuryCollections';
import Navbar from '../components/Navbar/Navbar';
import Testimonials from '../components/Testimonials/Testimonials';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LuxuryCollections />
        <FeaturedProducts />
        <BrandStory />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <WhatsAppButton />
      <Footer />
    </>
  );
}
