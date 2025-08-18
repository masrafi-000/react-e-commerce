import type { FunctionComponent, SVGProps } from "react";
import { supportedLngs } from "./i18n"

import BangladeshIcon from "@/shared/assets/icons/Bangladesh.svg?react";
import EnglishIcon from "@/shared/assets/icons/English.svg?react";

export type SupportedLngsType = (typeof supportedLngs)[number];

type LanguageIconType = Record<SupportedLngsType, FunctionComponent<SVGProps<SVGSVGElement>>>


export const languageIconList: LanguageIconType = {
    en: EnglishIcon,
    bn: BangladeshIcon,
    
}