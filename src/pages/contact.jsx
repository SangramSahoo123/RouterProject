import ContactSection from '../components/contactus/contact'
import BreadcumbBanner from '../components/breadcumb/bread-cumb-banner';
import ContactBanner from '../assets/images/contact-banner.jpg'
const ContactPage = () => {
    return (
        <>
            <BreadcumbBanner pageName={"Contact Us"} backgroundImage={ContactBanner} />
            <ContactSection />



        </>
    )
}
export default ContactPage;