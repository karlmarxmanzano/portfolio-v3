import SiteLayout from "@/components/layouts/site-layout";

const Layout = ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) => {
  return <SiteLayout>{children}</SiteLayout>;
}

export default Layout
