import AboutBannerImg from "../../assets/images/about-banner.jpeg"

const AboutBanner = ({ pageName }) => {

    console.log("about banner props", pageName)
    return (
        <>
            <div className="bredcumb-bg d-flex justify-content-center align-items-center" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),url(${AboutBannerImg})`, backgroundSize: "cover", backgroundAttachment: "fixed", height: "400px" }}>
                <h1 className="text-white text-center">{pageName}</h1>
            </div>
        </>
    )
}
export default AboutBanner;