import { AppIcon, Button, Input } from "@/shared/ui";
import styles from "./header.module.scss"
import LogoIcon from "@/shared/assets/icons/Logo.svg?react";
import MapPin from "@/shared/assets/icons/MapPin.svg?react";
import SearchIcon from "@/shared/assets/icons/Search.svg?react";
import UsersIcon from "@/shared/assets/icons/Users.svg?react";
import CircleIcon from "@/shared/assets/icons/Circle.svg?react";
import GermanyIcon from "@/shared/assets/icons/German.svg?react";
import EnglishIcon from "@/shared/assets/icons/English.svg?react";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/shared/config";

export const Header= () => {
    const {i18n} = useTranslation()
    const {toggleTheme} = useTheme()

    const toggleLanguage = () => {
        i18n.changeLanguage(i18n.language === 'en' ? 'de' : 'en')
    }

    return(
     <header className={styles.header}>
        <div className={styles.section}>
           <LogoIcon className={styles.logo} />
           <Button theme="ghost">
            <AppIcon Icon={MapPin} />
            <span>10115 New York</span>
           </Button>
        </div>
        <div className={styles.section}>
            <Input rounded placeholder={"Search by"} Icon={<AppIcon Icon={SearchIcon} size={18} theme="background" />} />
        </div>
        <div className={styles.section}>
        <Button theme="secondary" >Cart</Button>
        <Button theme="outline" >
            <AppIcon Icon={UsersIcon} />
            <span>Login</span>
        </Button>
        
        <Button onClick={toggleTheme} theme="ghost">
            <AppIcon Icon={CircleIcon} filled />
        </Button>

        <Button onClick={toggleLanguage} theme="ghost">
            {
                i18n.language === 'en' ? <AppIcon Icon={EnglishIcon} /> : <AppIcon Icon={GermanyIcon} />
            }
        </Button>
        </div>
     </header>
    )
}