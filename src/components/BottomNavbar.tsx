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
  const activeMenuIndex = NAV_ITEMS.findIndex(
    (navItem) => navItem.href === pathname,
  );

  return (
    <div className="fixed bottom-0 left-0 h-24 w-full backdrop-blur-xs rounded-full">
      <nav className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border px-4.5 py-1.5">
        <div className="relative flex">
          <div
            style={{
              transform: `translateX(${activeMenuIndex * 100}%)`,
            }}
            className="absolute h-12 w-12 rounded-full border border-gray-400 bg-gray-200 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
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
    </div>
  );
}

export default BottomNavbar;
