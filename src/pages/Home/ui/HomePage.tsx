import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import styles from "./HomePage.module.scss";

import { Header } from "@/widgets";
import { Footer } from "@/widgets/Footer";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <div className={styles.pageWrapper}>
      <Header />
      <main className={styles.content}>
        <h1 className={styles.title}>{t("hello")}</h1>

        <Link to={"/login"}>LoginPage</Link>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
