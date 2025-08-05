const ServiesSection = () => {
    return (
        <>
            <section className="services-section">
                <div className="container">
                    <h2 className="section-title fw-bold">Our Services</h2>
                    <div className="services-grid">
                        <div className="service-card">
                            <div className="icon-box"><i className="fas fa-stethoscope"></i></div>
                            <h3>General Checkup</h3>
                            <p>Comprehensive health assessments and routine medical care tailored to your needs.</p>
                        </div>
                        <div className="service-card">
                            <div className="icon-box"><i className="fas fa-heartbeat"></i></div>
                            <h3>Cardiology</h3>
                            <p>Expert heart care and diagnostics with advanced technology and experienced staff.</p>
                        </div>
                        <div className="service-card">
                            <div className="icon-box"><i className="fas fa-user-md"></i></div>
                            <h3>Consultation</h3>
                            <p>Book personalized medical consultations with our experienced specialists today.</p>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default ServiesSection;