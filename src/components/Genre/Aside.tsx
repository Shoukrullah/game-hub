import { Genre_Shape } from "../../hooks/useGenre";
import { FetchResponse } from "../../services/api-client";
import GenreContainer from "./GenreContainer";
import GenreHeading from "./GenreHeading"
import styles from "./GenreList.module.css";


interface Props {
    data:FetchResponse<Genre_Shape>
    isClicked: boolean;
    onClicked: ()=> void
}

function Aside({isClicked,onClicked,data}:Props) {
    return (
        <aside className={`${styles.aside} ${isClicked ? styles.modal : ""}`}>
        <GenreHeading
          isClicked={isClicked}
          onClicked={() => onClicked()}
        />
        <GenreContainer data={data} onClicked={() => onClicked()} />
      </aside>
    )
}

export default Aside
