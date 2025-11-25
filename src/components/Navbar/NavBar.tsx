import DarkMode from "./DarkMode/DarkMode";
import Logo from "./Logo/Logo";
import SearchBar from "./SearchBar/SearchBar";
import styles from "./NavBar.module.css";
import { CgSearch } from "react-icons/cg";


function NavBar() {
  return (
    <nav className={styles.navBar}>
      <Logo />
      <SearchBar icon={<CgSearch />} />
      <DarkMode />
    </nav>
  );
}

export default NavBar;
