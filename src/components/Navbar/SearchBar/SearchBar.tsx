import { useNavigate } from "react-router-dom";
import useStore from "../../../Store";
import styles from "./SearchBar.module.css";
import { ReactNode, useRef } from "react";

interface Props {
  icon: ReactNode;
}

function SearchBar({ icon }: Props) {
  const onHandelSearch = useStore((s) => s.onUpdateSearch);
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const handelSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (input.current && input.current.value) {
      onHandelSearch(input.current.value);
      navigate("/");
      input.current.value = "";
    }
  };
  return (
    <form className={styles.container} onSubmit={handelSubmit}>
      <label htmlFor="search">{icon}</label>
      <input
        // className={theme !== 'dark' ? styles.lightTheme : ''}
        id="search"
        type="text"
        ref={input}
        placeholder="Search games..."
        autoComplete="off"
      />
    </form>
  );
}

export default SearchBar;
