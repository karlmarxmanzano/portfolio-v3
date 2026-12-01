import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export const useCurrentUrl = () => {
  const pathname = usePathname();
  const [url, setUrl] = useState<URL | null>(null);

  useEffect(() => {
    setUrl(new URL(window.location.href));
  }, [pathname]);

  return url;
}
