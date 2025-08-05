import BreadcumbBanner from '../components/breadcumb/bread-cumb-banner'
import AboutSection from '../components/aboutus/about'
import MisionVision from '../components/aboutus/mission-vision'
import CommonComponent from '../components/commonComponet'


const AboutUs = () => {
    // const propsData = {
    //     firstname: "sangram",
    //     lastName: "sahoo"
    // }

    return (
        <>

            <BreadcumbBanner pageName={"About Us"} />
            <AboutSection />
            {/* <CommonComponent Heading="welcome" content="abd;jbjk;hrejhehujerhguherugh" img="/6.png" /> */}
            <MisionVision />
        </>
    )
}
export default AboutUs;