"use client";

import { useEffect } from "react";
import { createLogger } from "@/lib/logger";

const logger = createLogger("pwa");

export function ServiceWorkerRegister() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (!("serviceWorker" in navigator)) {
      logger.debug("service workers not supported");
      return;
    }

    const register = async () => {
      try {
        const registration = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
        });

        logger.info("service worker registered", {
          scope: registration.scope,
        });
      } catch (err) {
        logger.error("service worker registration failed", {
          error: err instanceof Error ? err.message : "unknown",
        });
      }
    };

    void register();
  }, []);

  return null;
}

