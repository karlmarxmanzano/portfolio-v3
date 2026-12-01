import "./globals.css";
import type { Metadata, Viewport } from "next";
import AppHeader from "@/components/layout/AppHeader";
import AppFooter from "@/components/layout/AppFooter";
import Provider from "@/provider/provider";
import { site } from "@/lib/data";
import { pageMetadata, siteDescription, siteTitle } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({ title: siteTitle, description: siteDescription, path: "/" }),
  // Each page sets its own canonical; inheriting "/" would mark every other URL (e.g. 404s) as a duplicate of home.
  alternates: undefined,
  title: {
    default: siteTitle,
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1117" },
  ],
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Provider>
          <AppHeader />
          {/* <a className="skip-link" href="#main">Skip to content</a> */}
          <main id="main">{children}</main>
          <AppFooter />
        </Provider>
      </body>
    </html>
  )
}

export default RootLayout
