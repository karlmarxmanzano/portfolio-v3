import AppHeader from "./app-header";
import AppFooter from "./app-footer";

interface Props {
  children: React.ReactNode
}

// Header, main landmark and footer around every page. Used by the (site) route group and by the root 404 page.
const SiteLayout = ({ children }: Props) => {
  return (
    <>
      <AppHeader />
      {/* <a className="skip-link" href="#main">Skip to content</a> */}
      <main id="main" className="mx-auto max-w-site px-6">{children}</main>
      <AppFooter />
    </>
  );
}

export default SiteLayout
