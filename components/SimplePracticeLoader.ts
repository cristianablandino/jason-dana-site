"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function SimplePracticeLoader() {
  const pathname = usePathname();

  useEffect(() => {
    document.getElementById("sp-widget")?.remove();
    const s = document.createElement("script");
    s.id = "sp-widget";
    s.src = "https://widget-cdn.simplepractice.com/assets/integration-1.0.js";
    s.async = true;
    document.body.appendChild(s);
  }, [pathname]);

  return null;
}
