import styles from './NetWorkError.module.css';
import {CiWifiOff} from 'react-icons/ci'

interface Props {
    message: string
}

function NetWorkError({message}:Props) {
    return (
        <div className={styles.NetWorkError}>
            <p>{message}</p>
            <p><CiWifiOff /></p>
        </div>
    )
}

export default NetWorkError
