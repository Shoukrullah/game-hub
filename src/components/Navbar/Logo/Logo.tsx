import styles from './Logo.module.css';
import logo_image from '../../../assets/logo.webp'
import { useNavigate } from 'react-router-dom';

function Logo() {
    const navigate = useNavigate();
    return (
        <div className={styles.container} onClick={()=> navigate('/')}>
            <img src={logo_image} alt="logo" />
        </div>
    )
}

export default Logo
