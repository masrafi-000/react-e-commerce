import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import styles from "./HomePage.module.scss";

import { Header } from "@/widgets";

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <>
      <Header />
      <h1 className={styles.title}>{t("hello")}</h1>

      <Link to={"/login"}>LoginPage</Link>
    </>
  );
};

export default HomePage;
