import { useLanguage } from "../../hooks/useLanguage";
import styles from "./styles.module.css";

export default function LanguageSwitcher() {
  const { toggleLanguage } = useLanguage();

  return (
    <button className={styles.btn} onClick={toggleLanguage}>
      Switch language
    </button>
  );
}
