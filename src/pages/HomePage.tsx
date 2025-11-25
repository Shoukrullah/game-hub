import GameGrid from "../components/Game/GameGrid";
import styles from "../components/HomePage.module.css";
import GenreList from "../components/Genre/GenreList";
import { useState } from "react";

function HomePage() {  
  const [isGamesLoaded,setGamesLoaded] = useState(false);
  const onGamesLoaded = ()=> {
    setGamesLoaded(true)
  }
  return (
    <section className={styles.homePage}>
      <GenreList isGamesLoaded={isGamesLoaded} />
      <GameGrid onGamesLoaded={onGamesLoaded}  />
    </section>
  );
}

export default HomePage;
