import { MouseEvent } from "react";
import styles from "./ButtonBlue.module.css";


const ButtonBlue = ({ className = null, text = "Checkout", onClick }) => {
  return (
    <button className={`${styles.buttonBlue} ${className}`} onClick={onClick}>
      {text}
    </button>
  );
};

export default ButtonBlue;
