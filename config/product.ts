// config/product.ts

export type SectionVariant = "split" | "full" | "statement";

export type Section = {
  variant?: SectionVariant; // default: "split"
  marker: string;
  context: string;
  title: string;
  description: string;
  align: "left" | "right";
  image?: string;
  imageAlt?: string;
};

export type Spec = {
  label: string;
  value: string;
};

export type ProductConfig = {
  brand: string;
  tagline: string;
  description: string;
  certificationLabel: string;
  metricUnit: string;
  metricMax: number;
  scrollCta: string;
  sections: Section[];
  closing: {
    title: string;
    description: string;
  };
  specs: Spec[];
  ctaLabel: string;
  ctaFootnote: string;
  footerNote: string;
  seo: {
    title: string;
    description: string;
    ogImage: string;
    siteUrl: string;
    locale: string;
  };
};

export const product: ProductConfig = {
  brand: "Abisal",
  tagline: "Resistencia certificada · 300M",
  description:
    "Un reloj mecánico construido para descender. Cada parte pensada para volver, sin falla, a la superficie.",
  certificationLabel: "Resistencia certificada · 300M",
  metricUnit: "M",
  metricMax: 300,
  scrollCta: "Descender",
  sections: [
    {
      variant: "split",
      marker: "0M",
      context: "En superficie",
      title: "Se nota en la muñeca antes de notarse en el agua.",
      description:
        "Caja de acero cepillado de 40mm. Cristal de zafiro resistente a rayones. El tipo de reloj que no necesita explicación para verse bien con una camisa.",
      align: "left",
      image:
        "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1000/v1781829264/Gemini_Generated_Image_udo6xdudo6xdudo6_foh8gx.png",
      imageAlt: "Reloj Abisal en muñeca, en superficie",
    },
    {
      variant: "split",
      marker: "50M",
      context: "Ducha, lluvia, alberca",
      title: "Olvídalo puesto. Literalmente.",
      description:
        "Sellado para resistir el uso diario sin pensarlo dos veces. No es un reloj que te quitas para lavarte las manos.",
      align: "right",
      image:
        "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1000/v1781829265/Gemini_Generated_Image_upm6v5upm6v5upm6_a76ef2.png",
      imageAlt: "Reloj Abisal resistente al agua en uso diario",
    },
    {
      variant: "statement",
      marker: "—",
      context: "Filosofía de diseño",
      title: "Cada componente existe por una razón. Ninguno por decoración.",
      description:
        "No hay piezas de relleno. Si algo no soporta presión, calor o impacto, no está en este reloj.",
      align: "left",
    },
    {
      variant: "full",
      marker: "200M",
      context: "Buceo recreativo",
      title: "Bisel unidireccional. Para contar lo que importa.",
      description:
        "Marca tu tiempo de inmersión sin depender de baterías ni pantallas. Gira, marca, desciende.",
      align: "left",
      image:
        "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1000/v1781829268/Gemini_Generated_Image_qwnor8qwnor8qwno_iuzdsn.png",
      imageAlt: "Reloj Abisal en buceo recreativo",
    },
    {
      variant: "split",
      marker: "300M",
      context: "Buceo profesional",
      title: "Construido para el punto donde otros relojes se rinden.",
      description:
        "Movimiento mecánico automático, sin pilas, sin electrónica que falle por presión. Cuerda con el movimiento de tu muñeca.",
      align: "right",
      image:
        "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1000/v1781831179/Gemini_Generated_Image_gp69mggp69mggp69_tsqect.png",
      imageAlt: "Reloj Abisal en buceo profesional",
    },
  ],
  closing: {
    title: "Vuelve a la superficie. Siempre.",
    description:
      "Abisal no es resistente al agua por accidente. Es resistente porque cada parte se diseñó pensando en el momento en que todo lo demás podría fallar.",
  },
  specs: [
    { label: "Resistencia", value: "300M" },
    { label: "Movimiento", value: "Automático" },
    { label: "Cristal", value: "Zafiro" },
    { label: "Caja", value: "40MM" },
  ],
 ctaLabel: "Reservar el mío",
  ctaFootnote: "Producción limitada · Entrega en 6 semanas",
  footerNote: "Hecho para volver a la superficie",
  seo: {
    title: "Abisal — Reloj de buceo mecánico",
    description:
      "Resistente a 300 metros. Construido para volver siempre a la superficie.",
    ogImage:
      "https://res.cloudinary.com/dcdawwvx2/image/upload/f_auto,q_auto,w_1200/v1781831179/Gemini_Generated_Image_gp69mggp69mggp69_tsqect.png",
    siteUrl: "https://abisal-landing.vercel.app",
    locale: "es_MX",
  },
};