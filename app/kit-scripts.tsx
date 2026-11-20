"use client";

import { useEffect } from "react";

// Os scripts do kit (system.js, motion.js, layout.js) mexem no DOM: menu do celular, barra de ação,
// momentos, hovers. Eles entram só depois da hidratação, para o React não desfazer o que fazem.
const KIT = ["/assets/system.js", "/assets/motion/motion.js", "/assets/layout/layout.js"];

export default function KitScripts() {
  useEffect(() => {
    for (const src of KIT) {
      if (document.querySelector(`script[src="${src}"]`)) continue;
      const s = document.createElement("script");
      s.type = "module";
      s.src = src;
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
