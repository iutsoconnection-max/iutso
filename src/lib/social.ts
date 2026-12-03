import instagramQr from "@/assets/qr-instagram.jpg.asset.json";
import tiktokQr from "@/assets/qr-tiktok.jpg.asset.json";

// Redes oficiales de WEIUTSO · IU Connection. Un solo lugar para que
// cualquier botón, ícono o QR de la site apunte a la cuenta real.
export const SOCIALS = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/iutso.connection",
    qr: instagramQr.url,
    qrAlt: "Código QR que abre el Instagram de IU Connection",
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@iutso.connection",
    qr: tiktokQr.url,
    qrAlt: "Código QR que abre el TikTok de IU Connection",
  },
] as const;

export type SocialName = (typeof SOCIALS)[number]["name"];
