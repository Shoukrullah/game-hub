import styles from './Skelton.module.css'
function Skelton() {
    return (
        <li className={styles.listContainer}>
            <div className={styles.firstSkelton}>
                <div></div>
            </div>
            <div className={styles.secondSkelton}></div>
        </li>
    )
}

export default Skelton
