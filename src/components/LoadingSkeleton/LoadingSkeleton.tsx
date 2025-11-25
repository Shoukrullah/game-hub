import styles from './LoadingSkeleton.module.css';
import Skelton from './Skelton';


const grid = [1,2,3,4,5,6,7,8];
function LoadingSkeleton() {
    return (
        <>
        <ul className={styles.container}>
            {grid.map((_,index)=> <Skelton key={index} />)}
        </ul>
        </>
    )
}

export default LoadingSkeleton
