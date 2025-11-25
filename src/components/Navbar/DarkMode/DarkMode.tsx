import SliderButton from "./SliderButton";
import styles from "./DarkMode.module.css";
import { useState } from "react";

function DarkMode() {
  return (
    <div className={styles.container}>
      <SliderButton />
      <p>Dark Mode</p>
    </div>
  );
}

export default DarkMode;
