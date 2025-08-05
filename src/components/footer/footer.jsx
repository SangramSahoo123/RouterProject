import SocialIcons from "../header/social-icons"
const FooterSection = () => {
    return (
        <>
            <footer className="footer bg-dark text-light pt-5 pb-4">
                <div className="container">
                    <div className="row">

                        <div className="col-md-4 col-sm-6 mb-4">
                            <h5 className="footer-title">YourCompany</h5>
                            <p>We provide digital solutions to boost your business presence online. Let’s connect and grow together.</p>
                        </div>


                        <div className="col-md-2 col-sm-6 mb-4">
                            <h6 className="footer-title">Links</h6>
                            <ul className="list-unstyled">
                                <li><a href="#" className="footer-link">Home</a></li>
                                <li><a href="#" className="footer-link">Services</a></li>
                                <li><a href="#" className="footer-link">About</a></li>
                                <li><a href="#" className="footer-link">Contact</a></li>
                            </ul>
                        </div>


                        <div className="col-md-3 col-sm-6 mb-4">
                            <h6 className="footer-title">Contact</h6>
                            <p><i className="bi bi-telephone-fill me-2"></i>+91 98765 43210</p>
                            <p><i className="bi bi-envelope-fill me-2"></i>info@example.com</p>
                            <p><i className="bi bi-geo-alt-fill me-2"></i>Bhubaneswar, Odisha</p>
                        </div>


                        <div className="col-md-3 col-sm-6 mb-4">
                            <h6 className="footer-title">Follow Us</h6>
                            <SocialIcons />
                        </div>
                    </div>
                    <hr className="border-light" />
                    <div className="text-center">
                        <p className="mb-0">&copy; 2025 YourCompany. All rights reserved.</p>
                    </div>
                </div>
            </footer>

        </>
    )
}
export default FooterSection;