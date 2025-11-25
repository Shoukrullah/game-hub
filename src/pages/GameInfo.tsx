import { useParams } from "react-router-dom";
import ExpandableText from "../components/ExpandableText";
import GameAttributes from "../components/GameAttributes";
import Heading from "../components/Heading";
import Spinner from "../components/Loader/Spinner";
import ScreenShots from "../components/ScreenShots";
import Video from "../components/Video";
import useGameInfo from "../hooks/useGameInfo";
import styles from "./GameInfo.module.css";
import { useEffect } from "react";

function GameInfo() {
  const { slug } = useParams<{ slug: string }>();
  const { data: games, isLoading, error } = useGameInfo(slug!);

  useEffect(() => {
    if (!slug) return;
    document.title = `GameHub + ${slug}`;

    return () => {
      document.title = "GameHub";
    };
  }, [slug]);

  if (isLoading) return <Spinner />;
  if (error) throw error;

  return (
    <div className={styles.container}>
      <div>
        <Heading>{games?.name}</Heading>
        <ExpandableText characters={300}>
          {games?.description_raw}
        </ExpandableText>
        <GameAttributes games={games} />
      </div>
      <div>
        <Video id={games?.id} />
        <ScreenShots id={games?.id} />
      </div>
    </div>
  );
}

export default GameInfo;
