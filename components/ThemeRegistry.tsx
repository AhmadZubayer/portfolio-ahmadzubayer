"use client";

import { createTheme, responsiveFontSizes, ThemeProvider } from "@mui/material/styles";

const headingFont = "var(--font-heading)";

let theme = createTheme({
  typography: {
    fontFamily: "var(--font-main)",
    h1: { fontFamily: headingFont },
    h2: { fontFamily: headingFont },
    h3: { fontFamily: headingFont },
    h4: { fontFamily: headingFont },
    h5: { fontFamily: headingFont },
    h6: { fontFamily: headingFont },
  },
});

theme = responsiveFontSizes(theme);

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
}
