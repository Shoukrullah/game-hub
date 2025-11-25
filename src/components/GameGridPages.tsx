import { InfiniteData } from "@tanstack/react-query";
import { FetchResponse } from "../services/api-client";
import { Game } from "../hooks/useGames";
import React from "react";
import GameCards from "./Game/GameCards";
import styles from './GameGridPages.module.css'

interface Props {
  data: InfiniteData<FetchResponse<Game>>;
}

function GameGridPages({ data }: Props) {
  return (
    <ul className={styles.container}>
      {data?.pages.map((pages, index) => (
        <React.Fragment key={index}>
          {pages.results.map((game) => (
            <GameCards key={game.id} game={game} />
          ))}
        </React.Fragment>
      ))}
    </ul>
  );
}

export default GameGridPages;
