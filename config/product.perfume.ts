// config/product.perfume.ts
import type { ProductConfig } from "./product";

export const product: ProductConfig = {
  brand: "Noctura",
  tagline: "Destilado en oscuridad · 12H",
  description:
    "Un perfume construido para la noche. Cada nota pensada para revelarse, sin prisa, con el paso de las horas.",
  certificationLabel: "Concentración certificada · 28% Parfum",
  metricUnit: "H",
  metricMax: 12,
  scrollCta: "Despertar",
  sections: [
    {
      variant: "split",
      marker: "0H",
      context: "Salida",
      title: "Se nota en la piel antes de notarse en el aire.",
      description:
        "Bergamota siciliana y pimienta rosa. La primera impresión, la que decide si te acercas o te alejas.",
      align: "left",
      image:
        "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1000/v1781829264/Gemini_Generated_Image_udo6xdudo6xdudo6_foh8gx.png",
      imageAlt: "Frasco de perfume Noctura, nota de salida",
    },
    {
      variant: "split",
      marker: "3H",
      context: "Corazón",
      title: "Olvídalo en la piel. Literalmente.",
      description:
        "Iris y vetiver se funden sin pensarlo dos veces. No es una fragancia que se retoca cada hora.",
      align: "right",
      image:
        "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1000/v1781829265/Gemini_Generated_Image_upm6v5upm6v5upm6_a76ef2.png",
      imageAlt: "Frasco de perfume Noctura, nota de corazón",
    },
    {
      variant: "statement",
      marker: "—",
      context: "Filosofía de creación",
      title: "Cada nota existe por una razón. Ninguna por decoración.",
      description:
        "No hay ingredientes de relleno. Si algo no aporta profundidad o memoria, no está en este perfume.",
      align: "left",
    },
    {
      variant: "full",
      marker: "6H",
      context: "Fondo, uso de noche",
      title: "Ámbar y cuero. Para dejar lo que importa.",
      description:
        "Se queda en la ropa sin depender de retoques constantes. Una aplicación, toda la noche.",
      align: "left",
      image:
        "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1000/v1781829268/Gemini_Generated_Image_qwnor8qwnor8qwno_iuzdsn.png",
      imageAlt: "Frasco de perfume Noctura, nota de fondo",
    },
    {
      variant: "split",
      marker: "12H",
      context: "Uso profesional/eventos",
      title: "Construido para la noche donde otros perfumes se rinden.",
      description:
        "Concentración Parfum, sin alcohol agresivo, sin desvanecerse antes de tiempo. Dura con el ritmo de tu noche.",
      align: "right",
      image:
        "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1000/v1781831179/Gemini_Generated_Image_gp69mggp69mggp69_tsqect.png",
      imageAlt: "Frasco de perfume Noctura, uso nocturno",
    },
  ],
  closing: {
    title: "Vuelve a la piel. Siempre.",
    description:
      "Noctura no se desvanece por accidente. Dura porque cada nota se eligió pensando en el momento en que las demás empiezan a desaparecer.",
  },
  specs: [
    { label: "Concentración", value: "28%" },
    { label: "Duración", value: "12H" },
    { label: "Volumen", value: "100ML" },
    { label: "Familia", value: "Amaderada" },
  ],
  ctaLabel: "Reservar el mío",
  ctaFootnote: "Producción limitada · Entrega en 2 semanas",
  footerNote: "Hecho para durar la noche entera",
  seo: {
    title: "Noctura — Perfume de noche",
    description:
      "Concentración 28% Parfum. Construido para durar toda la noche.",
    ogImage:
      "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1200/v1781831179/Gemini_Generated_Image_gp69mggp69mggp69_tsqect.png",
    siteUrl: "https://noctura-landing.vercel.app",
    locale: "es_MX",
  },
};