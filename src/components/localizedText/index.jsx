import { useLanguage } from "../../hooks/useLanguage";
import styles from "./styles.module.css";

const translations = {
  en: "English language was chosen",
  ru: "Русский язык выбран",
};

export default function LocalizedText() {
  const { language } = useLanguage();

  return (
    <h1 className={styles.title}>{translations[language]}</h1>
  );
}
