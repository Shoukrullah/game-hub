import { Genre_Shape } from "../../hooks/useGenre";
import getCropImage from "../../services/getCropImage";
import useStore from "../../Store";
import styles from "./Genre.module.css";

interface Props {
  genre: Genre_Shape;
  activeGenre: number | null;
  onActiveGenre: (num: number) => void;
  onClicked: ()=> void;
}
function Genre({ genre, activeGenre, onActiveGenre,onClicked }: Props) {
  const onSelectedGenre = useStore(s=> s.onUpdateGenre)
  return (
    <li
      className={styles.container}
    >
      <div>
        <img src={getCropImage(genre.image_background)} alt={genre.name} />
      </div>
      <button
        role="link"
        onClick={() => {
          onSelectedGenre(genre);
          onActiveGenre(genre.id);
          onClicked()
          console.log(genre);
        }}
        className={`${styles.btn} ${
          activeGenre === genre.id ? styles.active : ""
        }`}
      >
        {genre.name}
      </button>
    </li>
  );
}

export default Genre;
