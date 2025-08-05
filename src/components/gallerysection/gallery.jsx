import G1 from "../../assets/images/p1.png"
import G2 from "../../assets/images/p2.png"
import G3 from "../../assets/images/p3.png"
import G4 from "../../assets/images/p4.png"
const GallerySection = () => {
    return (
        <>
            <section className="gallery-section">
                <h2 className="mt-3 mb-5 text-center fw-bold section-title">OUR GALLERY</h2>
                <div className="gallery-container">
                    <div className="gallery-item">
                        <img src={G1} alt="Gallery 1" />
                        <div className="overlay">Image Title 1</div>
                    </div>
                    <div className="gallery-item">
                        <img src={G2} alt="Gallery 2" />
                        <div className="overlay">Image Title 2</div>
                    </div>
                    <div className="gallery-item">
                        <img src={G3} alt="Gallery 3" />
                        <div className="overlay">Image Title 3</div>
                    </div>
                    <div className="gallery-item">
                        <img src={G4} alt="Gallery 4" />
                        <div className="overlay">Image Title 4</div>
                    </div>

                </div>
            </section>
        </>

    )
}
export default GallerySection;