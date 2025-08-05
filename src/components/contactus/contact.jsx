import "./contact.css"
import ContactImg from "../../assets/images/contact.png"
const ContactSection = () => {
    return (
        <>
            <section className="contact-section">
                <div className="container">
                    <div className="contact-wrapper">
                        <div className="row">
                            {/* Left Column - Contact Form */}
                            <div className="col-lg-6">
                                <div className="contact-form">
                                    <h2>Get in Touch</h2>
                                    <form>
                                        <input type="text" className="custom-input" placeholder="Your Name" />
                                        <input type="email" className="custom-input" placeholder="Your Email" />
                                        <input type="text" className="custom-input" placeholder="Subject" />
                                        <textarea className="custom-textarea" placeholder="Your Message"></textarea>
                                        <button type="submit" className="submit-btn">Send Message</button>
                                    </form>
                                </div>
                            </div>

                            {/* Right Column - Image */}
                            <div className="col-lg-6">
                                <div className="contact-img">
                                    <img src={ContactImg} alt="contact img" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


        </>
    )
}
export default ContactSection;