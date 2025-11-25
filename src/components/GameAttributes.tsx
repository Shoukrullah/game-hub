import { GameInfo } from "../hooks/useGameInfo";
import DefinitionItem from "./DefinitionItem";
import Score from "./Score";
import styles from './GameAttributes.module.css'

interface Props {
    games: GameInfo | undefined
}

function GameAttributes({games}: Props) {
  return (
    <div className={styles.container}>
      <DefinitionItem term="Platforms">
        {games?.parent_platforms?.map((platform) => (
          <p key={platform.platform.id}>{platform.platform.name}</p>
        ))}
      </DefinitionItem>
      <DefinitionItem term="Metascore">
        <Score score={games?.metacritic!} />
      </DefinitionItem>
      <DefinitionItem term="Genres">
        {games?.genres.map((genre) => (
          <p key={genre.id}>{genre.name}</p>
        ))}
      </DefinitionItem>
      <DefinitionItem term="Publishers">
        {games?.publishers.map((publisher) => (
          <p key={publisher.id}>{publisher.name}</p>
        ))}
      </DefinitionItem>
    </div>
  );
}

export default GameAttributes;
