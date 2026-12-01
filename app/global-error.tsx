"use client";

import "./globals.css";
import Provider from "@/provider/provider";
import ErrorPage from "./error";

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
        <Provider>
          <main id="main">
            <ErrorPage error={error} reset={reset} />
          </main>
        </Provider>
      </body>
    </html>
  );
}

export default GlobalError
