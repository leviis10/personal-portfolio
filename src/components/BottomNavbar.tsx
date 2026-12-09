"use client";

import {
  ConstructionIcon,
  HouseIcon,
  PhoneIcon,
  RouteIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

// TODO: create constants file
const NAV_ITEMS = [
  {
    href: "/",
    Icon: HouseIcon,
  },
  {
    href: "/experiences",
    Icon: RouteIcon,
  },
  {
    href: "/projects",
    Icon: ConstructionIcon,
  },
  {
    href: "/contact",
    Icon: PhoneIcon,
  },
];

const computeNavItems = function (pathname: string) {
  return NAV_ITEMS.map((navItem) => ({
    href: navItem.href,
    title:
      pathname === navItem.href ? (
        <navItem.Icon size={24} fill="#000" />
      ) : (
        <navItem.Icon size={24} />
      ),
  }));
};

function BottomNavbar() {
  const pathname = usePathname();
  const activeMenuIndex = NAV_ITEMS.findIndex((navItem) => navItem.href === pathname);

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 rounded-full border p-1">
      <div className="relative flex">
        <div
          style={{
            transform: `translateX(${activeMenuIndex * 100}%)`,
          }}
          className="absolute h-12 w-12 rounded-full border border-gray-400 bg-gray-200 transition-all duration-300"
        ></div>

        {computeNavItems(pathname).map((navItem, i) => (
          <Link
            key={i}
            href={navItem.href}
            className="inline-block p-3 opacity-75"
          >
            {navItem.title}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default BottomNavbar;
