import PlatFormSelector from "./PlatFormSelector";
import SortSelector from "./SortSelector";
import styles from "../Game/GameGrid.module.css";

function AllDropDowns() {
  return (
    <div className={styles.platformBtn}>
      <PlatFormSelector />
      <SortSelector />
    </div>
  );
}

export default AllDropDowns;
