import AboutImg from "../../assets/images/about.png"
import { useNavigate, useLocation } from "react-router-dom";

const AboutSection = () => {
    const navigate = useNavigate();
    const location = useLocation();
    console.log("checking url param ", location)
    return (
        <>
            <section class="py-3">
                <div class="container">
                    <h2 className="pt-3 pb-3 text-center section-title">About Us</h2>
                    <div className="row">
                        <div className="col-md-6">
                            <h3 className="pt-2 pb-2" style={{ textAlign: 'left' }}>WELCOME TO OUR BUSINESS</h3>
                            <p className="pt-2 pb-2" style={{ textAlign: 'left' }}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, dignissimos doloremque, eos necessitatibus doloribus accusantium officiis vero inventore modi quibusdam distinctio voluptates explicabo aperiam nam quaerat nisi iste quae illo?Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit voluptatum laborum sequi ex ratione labore quia eius nemo reiciendis? Exercitationem, quidem pariatur esse dignissimos est accusantium! Soluta fugit eligendi quas!
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Mollitia, dignissimos doloremque, eos necessitatibus doloribus accusantium officiis vero inventore modi quibusdam distinctio voluptates explicabo aperiam nam quaerat nisi iste quae illo?Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit voluptatum laborum sequi ex ratione labore quia eius nemo reiciendis? Exercitationem, quidem pariatur esse dignissimos est accusantium! Soluta fugit eligendi quas!
                            </p>
                            <div className="custom_btn">
                                {location.pathname != "/AboutUs" ? <button onClick={() => navigate("/AboutUs")}>Know More</button> :
                                    <></>
                                }

                            </div>

                        </div>
                        <div className="col-md-6">
                            <img src={AboutImg} style={{ width: '450px' }} className="w-100" alt="about us img" />
                        </div>
                    </div>

                </div>
            </section>
        </>
    )
}

export default AboutSection;