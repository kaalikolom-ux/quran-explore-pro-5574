import * as React from "react";

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return window.innerWidth < MOBILE_BREAKPOINT;
    }
    return false;
  });

  React.useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return isMobile;
}

/**
 * Returns desktopSize (default: 18) for desktop viewport (>= 768px),
 * and mobileSize (default: 10) for mobile (< 768px) and mobile app.
 */
export function useResponsivePageSize(desktopSize = 18, mobileSize = 10): number {
  const isMobile = useIsMobile();
  const [isApp, setIsApp] = React.useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return Boolean(
        (window as any).QuranNative ||
        navigator.userAgent.includes("QuranExplorer") ||
        window.innerWidth < MOBILE_BREAKPOINT
      );
    }
    return false;
  });

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const checkApp = () => {
        setIsApp(
          Boolean(
            (window as any).QuranNative ||
            navigator.userAgent.includes("QuranExplorer") ||
            window.innerWidth < MOBILE_BREAKPOINT
          )
        );
      };
      checkApp();
      window.addEventListener("resize", checkApp);
      return () => window.removeEventListener("resize", checkApp);
    }
  }, []);

  return isMobile || isApp ? mobileSize : desktopSize;
}
