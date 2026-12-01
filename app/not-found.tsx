import type { Metadata } from "next";
import SiteLayout from "@/components/layouts/site-layout";
import ErrorView from "@/features/error/components/error-view";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

// Stays at the root so it also catches unmatched URLs, which never reach the (site) group, so it adds the site layout itself.
const NotFound = () => {
  return (
    <SiteLayout>
      <ErrorView
        status={404}
        title="This page doesn’t exist"
        lead="The link may be old, or the address has a typo. Case studies and the experience page moved to new addresses when the site was rebuilt."
        command="cd"
        output="cd: no such file or directory"
      />
    </SiteLayout>
  );
}

export default NotFound
