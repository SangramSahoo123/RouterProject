import BannerSlider from '../components/banner/banner'
import AboutSection from '../components/aboutus/about'
import ServiesSection from '../components/services/service'
import GallerySection from '../components/gallerysection/gallery'
import ContactSection from '../components/contactus/contact'
import MisionVision from '../components/aboutus/mission-vision'
const Home = () => {
    return (
        <div className="home">
            <BannerSlider />
            <AboutSection />
            <MisionVision />
            <ServiesSection />
            <GallerySection />
            <ContactSection />

        </div>
    )
}
export default Home;