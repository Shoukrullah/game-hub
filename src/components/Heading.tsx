import { CSSProperties, ReactNode } from "react";
import styles from './Heading.module.css';


interface Props {
  children: ReactNode;
  size?: number;
  marginBottom?: number;
  color?: string;
  marginTop?: number;
}

function Heading({
  children,
  color,
  marginBottom = 0,
  size,
  marginTop = 0,
}: Props) {
  const headerStyles: CSSProperties = {
    fontSize: size + "px",
    marginBottom: marginBottom + "px",
    color,
    marginTop: marginTop + "px",
  };
  return <h1 style={headerStyles} className={styles.headingContainer}>{children}</h1>;
}

export default Heading;
