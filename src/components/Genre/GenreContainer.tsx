import { useState } from "react";
import { Genre_Shape } from "../../hooks/useGenre";
import { FetchResponse } from "../../services/api-client";
import Genre from "./Genre";
// import styles from "./GenreContainer.module.css";

interface Props {
  data: FetchResponse<Genre_Shape>;
  onClicked: () => void;
}

function GenreContainer({data,onClicked}: Props) {
  const [activeGenre, setActiveGenre] = useState<number | null>(null);
  const onActiveGenre = (num: number) => {
    setActiveGenre(num);
  };
  return (
    <ul>
      {data?.results.map((genre) => (
        <Genre
          key={genre.id}
          onClicked={() => onClicked() }
          genre={genre}
          activeGenre={activeGenre}
          onActiveGenre={onActiveGenre}
        />
      ))}
    </ul>
  );
}

export default GenreContainer;
