import { Game } from "../../hooks/useGames";
import getCropImage from "../../services/getCropImage";
import styles from "./GameCards.module.css";
import PlatFormInformation from "../PlatFormInformation";
import { useNavigate } from "react-router-dom";

interface Prop {
  game: Game;
}

function GameCards({ game }: Prop) {
  const navigate = useNavigate();
  const handelClick = ()=> {
    navigate(`/games/${game.slug}`)
  }
  return (
    <li className={styles.eachCard} onClick={handelClick}>
      <div className={styles.imgContainer}>
        <img src={getCropImage(game.background_image)} alt={game.name} />
      </div>
      <PlatFormInformation game={game} />
    </li>
  );
}

export default GameCards;
