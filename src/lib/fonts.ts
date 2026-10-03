import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next } from "next/font/google";

const atkinsonNext = Atkinson_Hyperlegible_Next({
  display: "swap",
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson-next",
});

const atkinsonMono = Atkinson_Hyperlegible_Mono({
  display: "swap",
  subsets: ["latin", "latin-ext"],
  variable: "--font-atkinson-mono",
});

export const fontVariables = `${atkinsonNext.variable} ${atkinsonMono.variable}`;
