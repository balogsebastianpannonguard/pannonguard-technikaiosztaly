import { Cable, FileStack, GaugeCircle, Sparkles, type LucideIcon } from "lucide-react";

export type Module = {
  /** Sorszám a feladatlistában. */
  no: string;
  /** Rövid név a bal sávba. */
  label: string;
  /** A feladat teljes megnevezése. */
  title: string;
  text: string;
  icon: LucideIcon;
  /** Nyitott lezárás („és még sok más”): nem önálló munkaterület, a bal sávba nem kerül. */
  more?: boolean;
};

/** A Technikai osztály munkaterületei. Mind fejlesztés alatt áll, ezért egyelőre zárolva vannak. */
export const MODULES: Module[] = [
  {
    no: "01",
    label: "Pályázati anyagok",
    title: "Pályázati anyagok összeállítása során nagyobb mértékű átláthatóság",
    text: "Műszaki tartalom, ajánlatok és mellékletek egy áttekinthető helyen, hiánylistával.",
    icon: FileStack,
  },
  {
    no: "02",
    label: "Kompatibilitás",
    title: "Készülékek kompatibilitásának ellenőrzése",
    text: "Központok, érzékelők és modulok összeillésének ellenőrzése telepítés előtt.",
    icon: Cable,
  },
  {
    no: "03",
    label: "Szerelők terhelése",
    title: "Szerelők leterheltségének kimutatása",
    text: "Ki mennyire van lefoglalva, hol van szabad kapacitás – egy pillantással.",
    icon: GaugeCircle,
  },
  {
    no: "04",
    label: "És még sok más",
    title: "És még sok minden más…",
    text: "A Technikai osztály további napi feladatai is ide költöznek majd.",
    icon: Sparkles,
    more: true,
  },
];
