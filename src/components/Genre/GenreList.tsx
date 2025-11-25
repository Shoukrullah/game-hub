import { useEffect, useState } from "react";
import useGenre from "../../hooks/useGenre";
import Spinner from "../Loader/Spinner";
import NetWorkError from "../NetWorkError";
import GenreButton from "./GenreButton";
import Aside from "./Aside";

interface Props {
  isGamesLoaded: boolean;
}
function GenreList({ isGamesLoaded }: Props) {
  const { data, isLoading, error } = useGenre();
  const [isClicked, setClicked] = useState(false);

  useEffect(() => {
    const handelEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setClicked(false);
      }
    };
    document.addEventListener("keydown", handelEscape);

    return () => {
      document.removeEventListener("keydown", handelEscape);
    };
  }, [isClicked]);

  useEffect(() => {
    const handelSize = () => {
      if (window.innerWidth > 992) {
        setClicked(false);
      }
    };
    window.addEventListener("resize", handelSize);
    return () => {
      window.removeEventListener("resize", handelSize);
    };
  }, [isClicked]);
  if (isLoading) return <Spinner />;
  if (error) return <NetWorkError message={error.message} />;
  return (
    <>
      <Aside
        isClicked={isClicked}
        onClicked={() => setClicked(false)}
        data={data}
      />
      <GenreButton
        isClicked={isClicked}
        isGameLoaded={isGamesLoaded}
        onClicked={() => setClicked((pre) => !pre)}
      />
    </>
  );
}

export default GenreList;
