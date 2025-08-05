import Banner1 from "../../assets/images/b1.jpg"
import Banner2 from "../../assets/images/b2.jpg"
import Banner3 from "../../assets/images/b3.jpg"
import "./banner.css"
const BannerSlider = () => {
    return (
        <>
            <section>
                <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <div className="banner-wraper">
                                <img src={Banner1} className="d-block w-100" alt="Slide 1" />
                                <div className="overlay"></div>
                            </div>
                        </div>
                        <div className="carousel-item">
                            <div className="banner-wraper">
                                <img src={Banner2} className="d-block w-100" alt="Slide 2" />
                                <div className="overlay"></div>
                            </div>

                        </div>
                        <div className="carousel-item">
                            <div className="banner-wraper">
                                <img src={Banner3} className="d-block w-100" alt="Slide 3" />
                                <div className="overlay"></div>
                            </div>
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </section>
        </>
    )
}

export default BannerSlider;