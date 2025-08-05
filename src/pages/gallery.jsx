import GallerySection from '../components/gallerysection/gallery'
import BreadcumbBanner from '../components/breadcumb/bread-cumb-banner';

const GalleryPage = () => {
    return (
        <>
            <BreadcumbBanner pageName="Gallary" />
            <GallerySection />
        </>
    )
}
export default GalleryPage;