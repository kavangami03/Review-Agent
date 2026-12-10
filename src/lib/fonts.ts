import { Google_Sans, Google_Sans_Flex, Google_Sans_Code } from "next/font/google";

/**
 * Google's own typefaces (open-licensed on Google Fonts), so the page feels familiar to anyone who has
 * left a Google review. Flex (variable, optical size) for headlines, Google Sans for body, Code for data.
 *
 * Next has no stored fallback metrics for these families and warns on every compile, so each font names
 * its own size-matched fallback instead (the "… Fallback" @font-face rules in globals.css, measured from
 * the real font files). The swap from fallback to web font then causes no layout shift.
 */
export const fontSans = Google_Sans({
  subsets: ["latin"],
  variable: "--font-sans-src",
  display: "swap",
  fallback: ["Google Sans Fallback"],
  adjustFontFallback: false,
});

export const fontDisplay = Google_Sans_Flex({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display-src",
  display: "swap",
  fallback: ["Google Sans Flex Fallback"],
  adjustFontFallback: false,
});

export const fontMono = Google_Sans_Code({
  subsets: ["latin"],
  variable: "--font-mono-src",
  display: "swap",
  preload: false,
  fallback: ["Google Sans Code Fallback"],
  adjustFontFallback: false,
});

export const fontVariables = `${fontSans.variable} ${fontDisplay.variable} ${fontMono.variable}`;
