import { Game } from "../hooks/useGames";
import PlatFormIconList from "./PlatFormIconList";
import styles from "./PlatFormInformation.module.css";
import Score from "./Score";
interface Prop {
  game: Game;
}
function PlatFormInformation({ game }: Prop) {
  return (
    <div className={styles.information}>
      <div className={styles.containerIcon}>
        <ul className={styles.icons}>
          {game.parent_platforms?.map((platform, index) => (
            <PlatFormIconList key={index} platform={platform} />
          ))}
        </ul>
        <Score score={game.metacritic} />
      </div>
      <h4>{game.name}</h4>
    </div>
  );
}

export default PlatFormInformation;
