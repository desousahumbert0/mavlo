"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icons";

/** Light / dark switch. The choice is remembered; without one, the device setting applies. */
export default function ThemeToggle({ label }: { label: string }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    setDark(current ? current === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("mavlo-theme", next);
    } catch {
      /* storage blocked: the choice just lasts for this visit */
    }
    setDark(!dark);
  }

  return (
    <button type="button" className="icon-btn" aria-label={label} aria-pressed={dark} title={label} onClick={toggle}>
      <Icon name={dark ? "sun" : "moon"} size={18} />
    </button>
  );
}
