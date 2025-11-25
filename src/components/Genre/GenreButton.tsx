import { useEffect, useState } from 'react';
import styles from './GenreButton.module.css'
import { LuSquareMenu } from 'react-icons/lu';

interface Props {
    isGameLoaded: boolean;
    isClicked: boolean;
    onClicked: ()=> void
}

function GenreButton({isClicked,isGameLoaded,onClicked}:Props) {
  const [isFixed,setFixed] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setFixed(window.scrollY > 900);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isFixed]);
  

    return (
        <>
        {isGameLoaded && (
        <div className={`${styles.listBtn} ${isClicked ? "hidden" : ""} `}>
          <LuSquareMenu
            className={`${isClicked ? styles.boxShadow : ""} ${isFixed ? styles.Fixed : ''}`}
            onClick={onClicked}
          />
          <p>Genres</p>
        </div>
      )}
      </>
    )
}

export default GenreButton
