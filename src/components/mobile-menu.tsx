"use client";

import { useState } from "react";
import { MenuIcon } from "@/components/icons";

type MobileMenuProps = { links: { href: string; label: string }[] };

export function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative md:hidden">
      <button
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        className="rounded-lg p-2 text-slate-700 hover:bg-sky-50"
      >
        <MenuIcon />
      </button>

      {open && (
        <ul className="absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl border border-sky-100 bg-white py-2 shadow-xl">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-5 py-2.5 text-sm text-slate-700 hover:bg-sky-50"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
