import { useEffect } from "react";
import useGames from "../../hooks/useGames";
import useStore from "../../Store";
import AllDropDowns from "../DropDown and Platforms/AllDropDowns";
import FetchMoreGames from "../FetchMoreGames";
import GameGridPages from "../GameGridPages";
import Heading from "../Heading";
import LoadingSkeleton from "../LoadingSkeleton/LoadingSkeleton";
import NetWorkError from "../NetWorkError";
import styles from "./GameGrid.module.css";

interface Props {
  onGamesLoaded: () => void;
}

function GameGrid({ onGamesLoaded }: Props) {
  const gameQuery = useStore((s) => s.gameQuery);
  const {
    data,
    isLoading,
    error,
    status,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
  } = useGames(gameQuery);

  useEffect(() => {
    if (status === "success") {
      onGamesLoaded();
    }
  }, [status]);

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <NetWorkError message={error.message} />;
  const { genre, platform } = gameQuery;
  return (
    <section className={styles.section}>
      <Heading size={40} marginBottom={12}>
        {platform?.name || ""} {genre?.name} Games
      </Heading>
      <AllDropDowns />
      <GameGridPages data={data!} />
      {hasNextPage && (
        <FetchMoreGames
          fetchNextPage={fetchNextPage}
          isFetchingNextPage={isFetchingNextPage}
        />
      )}
    </section>
  );
}
export default GameGrid;
