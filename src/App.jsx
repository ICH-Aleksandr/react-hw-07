import LocalizedText from "./components/localizedText";
import LanguageSwitcher from "./components/languageSwitcher";
import styles from "./App.module.css";

export default function App() {
  return (
    <div className={styles.page}>
      <LocalizedText />
      <LanguageSwitcher />
    </div>
  );
}
