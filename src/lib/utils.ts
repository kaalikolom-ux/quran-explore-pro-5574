import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isUuid(str?: string | null): boolean {
  if (!str) return false;
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(str);
}

export function scrollToHero() {
  if (typeof window === "undefined") return;
  const el = document.getElementById("hero-section");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  if (window.location.hash) {
    window.history.replaceState(null, "", window.location.pathname);
  }
  window.dispatchEvent(new CustomEvent("scroll-to-hero"));
}

/**
 * Schedule non-critical background work on first user interaction
 * or after an idle timeout fallback (keeps initial paint & TBT clean).
 */
export function scheduleOnFirstInteractionOrIdle(
  callback: () => void,
  fallbackMs = 10000
): () => void {
  if (typeof window === "undefined") return () => {};
  let triggered = false;
  let idleHandle: number | undefined;
  let timerId: number | undefined;

  const cleanup = () => {
    if (timerId !== undefined) window.clearTimeout(timerId);
    if (idleHandle !== undefined && "cancelIdleCallback" in window) {
      (window as unknown as { cancelIdleCallback: (id: number) => void }).cancelIdleCallback(
        idleHandle
      );
    }
    window.removeEventListener("pointerdown", trigger);
    window.removeEventListener("keydown", trigger);
    window.removeEventListener("scroll", trigger);
  };

  const trigger = () => {
    if (triggered) return;
    triggered = true;
    cleanup();
    callback();
  };

  timerId = window.setTimeout(() => {
    if ("requestIdleCallback" in window) {
      idleHandle = (
        window as unknown as { requestIdleCallback: (cb: () => void) => number }
      ).requestIdleCallback(trigger);
    } else {
      trigger();
    }
  }, fallbackMs);

  window.addEventListener("pointerdown", trigger, { passive: true, once: true });
  window.addEventListener("keydown", trigger, { passive: true, once: true });
  window.addEventListener("scroll", trigger, { passive: true, once: true });

  return cleanup;
}

