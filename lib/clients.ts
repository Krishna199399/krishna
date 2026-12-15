import { asset } from "./site";

export interface ClientLogo {
  id: string;
  name: string;
  file: string;
  alt: string;
  bg?: string;
  theme?: "dark" | "flush";
}

// Deduplicated approved client logos from public/clients/.
// Note: client-13.png (duplicate of client-05.png) and client-14.png (duplicate of client-04.png) are intentionally omitted.
export const clientLogos: ClientLogo[] = [
  { id: "bikano", name: "Bikano", file: "bikano.avif", alt: "Bikano" },
  { id: "aachi", name: "Aachi", file: "client-10.jpeg", alt: "Aachi — The Mother of Good Taste", bg: "#f7f7f7" },
  { id: "yu", name: "Yu", file: "yu.avif", alt: "Yu" },
  { id: "chik-plaza", name: "Chik Plaza", file: "chik-plaza.png", alt: "Chik Plaza" },
  { id: "goldcup", name: "Goldcup", file: "client-01.png", alt: "Goldcup" },
  { id: "ekora", name: "Ekora", file: "client-02.png", alt: "Ekora — Be Natural" },
  { id: "wise-mama", name: "Wise Mama", file: "client-04.png", alt: "Wise Mama" },
  { id: "laurik", name: "Laurik", file: "client-03.png", alt: "Laurik" },
  { id: "omg-snacking", name: "OMG! Snacking", file: "client-11.jpeg", alt: "OMG! Snacking", bg: "#000000", theme: "dark" },
  { id: "vijaya-karadant", name: "Vijaya Karadant", file: "client-07.jpeg", alt: "Vijaya Karadant Since 1907" },
  { id: "bargain", name: "Bargain", file: "bargain.jpg", alt: "Bargain" },
  { id: "powann-doughpaze", name: "Powann / DoughPaze", file: "client-09.jpeg", alt: "Powann & DoughPaze", bg: "#000000", theme: "dark" },
  { id: "torrque", name: "Torrque", file: "client-06.jpeg", alt: "Torrque", bg: "#2c1654", theme: "flush" },
  { id: "awaki", name: "Awaki", file: "client-12.jpeg", alt: "Awaki", bg: "#232829", theme: "flush" },
  {
    id: "sbkvaf",
    name: "Shree Bavi Basaveswar Krishna Valley Agri Foundation",
    file: "client-08.jpeg",
    alt: "Shree Bavi Basaveswar Krishna Valley Agri Foundation Baluti",
  },
  { id: "aahara-astra", name: "Aahara Astra", file: "client-05.png", alt: "Aahara Astra", bg: "#f7eff5" },
];

export const clientLogoSrc = (logo: Pick<ClientLogo, "file">) => asset(`clients/${logo.file}`);

export const clientsCopy = {
  eyebrow: "Clients We Work With",
  headingTop: "Trusted by food founders,",
  headingAccent: "FMCG brands and FPOs.",
  text: "Food, beverage, dairy, nutraceutical and agri businesses — from first-time founders and FPOs to established manufacturers — work with C2Ex.",
};
