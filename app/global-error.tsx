"use client";

import "./globals.css";
import Providers from "./providers";
import ErrorPage from "@/features/error/components/error-page";

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

const GlobalError = ({ error, reset }: Props) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Something went wrong</title>
        <meta name="robots" content="noindex" />
      </head>
      <body>
        <Providers>
          <main id="main" className="mx-auto max-w-site px-6">
            <ErrorPage error={error} reset={reset} />
          </main>
        </Providers>
      </body>
    </html>
  );
}

export default GlobalError
