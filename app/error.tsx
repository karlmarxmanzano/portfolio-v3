"use client";

import { startTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import ErrorView from "@/components/error/ErrorView";
import Button from "@/components/ui/Button";
import { site } from "@/lib/data";
import { useCurrentUrl } from "@/hooks/use-current-url";

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

// Catches errors thrown while rendering any page; the header and footer stay in place.
// global-error.tsx reuses it when the root layout itself fails.
const ErrorPage = ({ error, reset }: Props) => {
  const router = useRouter();
  const url = useCurrentUrl();

  useEffect(() => {
    console.error(error);
  }, [error]);

  // reset() alone only re-renders on the client; refresh() also re-fetches the server components that may have thrown.
  const retry = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  const subject = `Error on ${url ? url.pathname : "the site"}`;
  const body = [url && `Page: ${url.href}`, error.digest && `Reference: ${error.digest}`].filter(Boolean).join("\n");
  const reportHref = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <ErrorView
      status={500}
      title="This page hit an error"
      lead="Something on my side went wrong, not yours. Try loading it again. If it keeps happening, an email with the page address helps me fix it."
      command="open"
      output="error: the page failed to load"
      actions={
        <>
          <Button onClick={retry} size="xl" rounded>Try again</Button>
          <Button href={reportHref} variant="outline" size="xl" rounded>Report it by email</Button>
        </>
      }
    />
  );
}

export default ErrorPage
