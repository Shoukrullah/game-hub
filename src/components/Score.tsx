import { CSSProperties } from 'react';
import styles from './Score.module.css'
import useStore from '../Store';
interface Prop {
    score: number
}
const scoreColorDark= (num:number) : string=> {
    if(num > 85) return '#242a2e';
    else if (num > 70 ) return '#2d3439';
    else if (num > 55 ) return '#42484d'
    else return 'rgba(0, 0, 0, 0.603)'
}

const scoreColorLight = (num: number)=> {
    if(num > 85) return '#d6dee0';
    else if (num > 70 ) return '#ececec';
    else if (num > 55 ) return '#aaa'
    else return 'rgba(59, 65, 59, 0.11)'
}

// const newTechnique = score > 75 ? 'green' : score > 70 ? 'red' : score > 55 ? 'blue': 'pink' ;
const styleCss:CSSProperties = {
    
}

function Score({score}:Prop) {
    const isDark = useStore(s=> s.isDarkTrue);
    const myStyles:CSSProperties = {
        backgroundColor: isDark ? scoreColorDark(score): scoreColorLight(score)
    }
    return (
        <div style={myStyles} className={styles.score}>
            {score}
        </div>
    )
}

export default Score
