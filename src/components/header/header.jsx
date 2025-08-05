import styles from "../header/header.module.css";
import MainLogo from "../../assets/images/logo.png";
import SocialIcons from "../header/social-icons";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <header>
            <nav className={`navbar navbar-expand-lg fixed-top ${styles['custom-header-css']}`}>
                <div className="container">
                    <Link className="navbar-brand" to="/">
                        <img src={MainLogo} style={{ width: "140px" }} alt="logo" />
                    </Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav m-auto">
                            <li className="nav-item">
                                <Link to="/" className="nav-link active" aria-current="page">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/AboutUs" className="nav-link">About us</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/ServicePage" className="nav-link">Services</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/GalleryPage" className="nav-link">Gallery</Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/ContactPage" className="nav-link">Contact</Link>
                            </li>
                        </ul>
                    </div>
                    {/* Right: Social Icons */}
                    <SocialIcons />
                </div>
            </nav>
        </header>
    );
};

export default Header;
