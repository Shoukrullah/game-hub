import Heading from "../Heading";
import styles from './GenreHeading.module.css';
import {AiOutlineClose} from 'react-icons/ai';

interface Props {
  isClicked: boolean
  onClicked: ()=> void
}

function GenreHeading({isClicked,onClicked}:Props) {
  return (
    <div className={styles.GenreHeading}>
      <Heading marginBottom={10} size={24} marginTop={18}>
        Genres
      </Heading>
      {isClicked && <button onClick={()=>onClicked()}><AiOutlineClose /></button>}
    </div>
  );
}

export default GenreHeading;
