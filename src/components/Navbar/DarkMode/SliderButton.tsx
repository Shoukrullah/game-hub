import { useEffect, useState } from "react";
import styles from "./SliderButton.module.css";
import { CiLight } from "react-icons/ci";
import { MdOutlineNightlight } from "react-icons/md";
import useStore from "../../../Store";
function SliderButton() {
  const [isDark, setDark] = useState<boolean>(() => {
    const storage = localStorage.getItem("theme");
    return storage === "dark" ? true : false;
  });

    const onDarkUpdate = useStore(s=> s.onDarkUpdate);

  useEffect(() => {
    const theme = !isDark ? "light" : "dark";
    document.body.setAttribute("data-theme", theme);
    onDarkUpdate(!isDark? true : false);

  }, [isDark]);
  return (
    <div
      className={styles.container}
      onClick={() => {
        setDark((pre) => !pre);
        localStorage.setItem("theme", !isDark ? "dark" : "light");
      }}
    >
      <div
        className={`${styles.darkModeContainer} ${
          isDark ? styles.buttonContainer : ""
        }`}
      >
        {isDark && <CiLight className={`${isDark ? styles.svgLight : ""}`} />}
        {!isDark && (
          <MdOutlineNightlight
            className={`${!isDark ? styles.svgNight : ""}`}
          />
        )}
        <button
          className={`${styles.btn} ${isDark ? styles.btnDark : ""}`}
        ></button>
      </div>
    </div>
  );
}

export default SliderButton;
