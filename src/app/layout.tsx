import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Lora, Manrope } from "next/font/google";
import { PaperTextureOverlay } from "@/components/PaperTextureOverlay";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ananthanunni & Gayathri | Engagement Invitation",
  description:
    "With joyous hearts, Ananthanunni & Gayathri invite you to celebrate their engagement on 7 February 2027 at Le Grand Convention Centre, Njeezhoor, Kerala.",
  keywords: [
    "Ananthanunni",
    "Gayathri",
    "Engagement Invitation",
    "Kerala",
    "Njeezhoor",
    "Le Grand Convention Centre",
  ],
  openGraph: {
    title: "Ananthanunni & Gayathri | Engagement Invitation",
    description:
      "Celebrate the engagement of Ananthanunni & Gayathri on 7 February 2027 in Njeezhoor, Kerala.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#F4F1EA",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      style={{ colorScheme: "light" }}
      className={`${cormorant.variable} ${manrope.variable} ${lora.variable} h-full`}
    >
      <body className="min-h-full bg-linen text-palm font-sans antialiased">
        <PaperTextureOverlay />
        {children}
      </body>
    </html>
  );
}
