"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  CONTACT_ICON,
  CONTACT_NAVIGATION_URL,
  EXPERIENCES_ICON,
  EXPERIENCES_NAVIGATION_URL,
  HOME_ICON,
  HOME_NAVIGATION_URL,
} from "@/shared/constants/navigation";

import BottomNavbarIconRenderer from "./BottomNavbarIconRenderer";

const NAV_ITEMS = [
  {
    href: HOME_NAVIGATION_URL,
    icon: HOME_ICON,
  },
  {
    href: EXPERIENCES_NAVIGATION_URL,
    icon: EXPERIENCES_ICON,
  },
  {
    href: CONTACT_NAVIGATION_URL,
    icon: CONTACT_ICON,
  },
];

function BottomNavbar() {
  const pathname = usePathname();
  const activeMenuIndex = NAV_ITEMS.findIndex(
    (navItem) => navItem.href === pathname,
  );

  return (
    <div className="fixed bottom-0 left-0 h-18 w-full rounded-full backdrop-blur-xs">
      <nav className="absolute top-1/2 left-1/2 -translate-1/2 rounded-full border px-4.5 py-1">
        <div className="relative flex">
          <div
            style={{
              transform: `translateX(${activeMenuIndex * 100}%)`,
            }}
            className="absolute size-11 rounded-full border border-gray-400 bg-gray-200 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          ></div>

          {NAV_ITEMS.map((navItem, i) => (
            <Link
              key={i}
              href={navItem.href}
              className="inline-block p-2.5 opacity-75"
            >
              <BottomNavbarIconRenderer
                pathname={pathname}
                href={navItem.href}
                iconName={navItem.icon}
              />
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default BottomNavbar;
