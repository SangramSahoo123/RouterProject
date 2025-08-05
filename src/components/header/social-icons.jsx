import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import styles from "../header/header.module.css"
const SocialIcons = () => {
    return (
        <>
            <div className={`d-none d-lg-flex ${styles.socialIcons}`}>
                <a href="#" className={styles.icon}><FaFacebookF /></a>
                <a href="#" className={styles.icon}><FaInstagram /></a>
                <a href="#" className={styles.icon}><FaLinkedinIn /></a>
            </div>
        </>
    )
}
export default SocialIcons;