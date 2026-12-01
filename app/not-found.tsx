import type { Metadata } from "next";
import ErrorView from "@/components/error/ErrorView";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const NotFound = () => {
  return (
    <ErrorView
      status={404}
      title="This page doesn’t exist"
      lead="The link may be old, or the address has a typo. Case studies and the experience page moved to new addresses when the site was rebuilt."
      command="cd"
      output="cd: no such file or directory"
    />
  );
}

export default NotFound
