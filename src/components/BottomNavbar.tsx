"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    href: "/",
    title: "Home",
  },
  {
    href: "/experiences",
    title: "Experiences",
  },
  {
    href: "/projects",
    title: "Projects",
  },
  {
    href: "/contacts",
    title: "Contacts",
  },
];

function BottomNavbar() {
  const pathname = usePathname();

  const computeNavLinkClass = function (path: string) {
    let result = "inline-block px-1 py-3 opacity-75";

    if (pathname === path) {
      result += " border border-gray-400 rounded-full bg-gray-200";
    }

    return result;
  };

  return (
    <nav className="fixed bottom-8 left-1/2 flex -translate-x-1/2 rounded-full border p-1">
      {navItems.map((navItem, i) => (
        <Link
          key={i}
          href={navItem.href}
          className={computeNavLinkClass(navItem.href)}
        >
          {navItem.title}
        </Link>
      ))}
    </nav>
  );
}

export default BottomNavbar;
