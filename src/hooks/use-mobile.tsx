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
 * Returns desktopSize (default: 12) for viewport >= 768px,
 * and mobileSize (default: 9) for viewport < 768px.
 */
export function useResponsivePageSize(desktopSize = 12, mobileSize = 9): number {
  const isMobile = useIsMobile();
  return isMobile ? mobileSize : desktopSize;
}
