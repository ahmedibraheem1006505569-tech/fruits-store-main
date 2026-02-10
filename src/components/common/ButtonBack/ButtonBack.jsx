import { MouseEvent } from "react";
import styles from "./ButtonBack.module.css";
import BackIcon from "../../../icons/BackIcon";


const ButtonBack = ({ className = null, onClick }) => {
  return (
    <button className={`${styles.buttonBack} ${className}`} onClick={onClick}>
      <BackIcon className={styles.backIcon} />
    </button>
  );
};

export default ButtonBack;
