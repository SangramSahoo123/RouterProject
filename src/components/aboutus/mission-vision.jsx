import { BsBullseye, BsEye } from 'react-icons/bs';
const MisionVision = () => {
    return (
        <>
            <section className="mission-vision-section py-5">
                <div className="container">
                    <div className="section-header text-center mb-5">
                        <h2 className="fw-bold">Our <span style={{ color: 'skyblue' }}>Mission</span> & <span style={{ color: 'skyblue' }}>Vision</span></h2>
                        <p className="text-muted">What drives us forward and our future aspirations.</p>
                    </div>
                    <div className="row g-4">

                        <div className="col-md-6">
                            <div className="card mission-card shadow-sm h-100 p-4">
                                <div className="icon-box mb-3">
                                    <BsBullseye style={{ color: 'skyblue' }} />
                                </div>
                                <h4 className="fw-semibold">Our Mission</h4>
                                <p>To deliver high-quality, accessible services that improve the health and well-being of our community with compassion, innovation, and integrity.</p>
                            </div>
                        </div>

                        <div className="col-md-6">
                            <div className="card vision-card shadow-sm h-100 p-4">
                                <div className="icon-box mb-3">
                                    <BsEye style={{ color: 'skyblue' }} />
                                </div>
                                <h4 className="fw-semibold">Our Vision</h4>
                                <p>To be a leader in healthcare excellence, recognized for delivering outstanding patient-centered services and setting new standards in our field.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}
export default MisionVision;