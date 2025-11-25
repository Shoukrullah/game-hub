import { ReactNode, useState } from "react";
import styles from "./ExpandableText.module.css";

interface Props {
  children: string | undefined;
  characters?: number;
}

function ExpandableText({ children, characters = 100 }: Props) {
  const [isExpanded, setExpanded] = useState(true);
  if (!children) return;
  return (
    <div
      className={styles.container}
      onClick={(e) => {
        setExpanded((pre) => !pre);
      }}
    >
      {isExpanded ? children?.substring(0, characters) + " ..." : children}
      <button>{isExpanded ? "Show more" : "Show less"}</button>
    </div>
  );
}

export default ExpandableText;
