"use client";

import ThemeProvider from "./theme-provider";

interface Props {
  children: React.ReactNode
}

const Provider = ({ children }: Props) => {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </ThemeProvider>
  );
}

export default Provider
