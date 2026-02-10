import { MouseEvent } from "react";
import styles from "./ButtonWhite.module.css";
import BagIcon from "../../../icons/BagIcon";


const ButtonWhite = ({ className = null, text = "Add to Bag", onClick }) => {
  return (
    <button className={`${styles.buttonWhite} ${className}`} onClick={onClick}>
      <BagIcon className={styles.bag} />
      {text}
    </button>
  );
};

export default ButtonWhite;
