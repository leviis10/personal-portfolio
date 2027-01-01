import { HashIcon, HouseIcon, PhoneIcon, RouteIcon } from "lucide-react";

import {
  BOTTOM_NAVIGATION_FILL_COLOR,
  BOTTOM_NAVIGATION_ICON_SIZE,
} from "@/shared/constants/navigation";
import IconName from "@/shared/types/bottomNavbar/IconName";

interface BottomNavbarIconRendererProps {
  pathname: string;
  href: string;
  iconName: IconName;
}

const computeFillColor = function (pathname: string, href: string) {
  if (pathname !== href) {
    return "transparent";
  }

  return BOTTOM_NAVIGATION_FILL_COLOR;
};

function BottomNavbarIconRenderer({
  pathname,
  href,
  iconName,
}: BottomNavbarIconRendererProps) {
  switch (iconName) {
    case "house":
      return (
        <HouseIcon
          size={BOTTOM_NAVIGATION_ICON_SIZE}
          fill={computeFillColor(pathname, href)}
        />
      );

    case "route":
      return (
        <RouteIcon
          size={BOTTOM_NAVIGATION_ICON_SIZE}
          fill={computeFillColor(pathname, href)}
        />
      );

    case "phone":
      return (
        <PhoneIcon
          size={BOTTOM_NAVIGATION_ICON_SIZE}
          fill={computeFillColor(pathname, href)}
        />
      );

    default:
      return (
        <HashIcon
          size={BOTTOM_NAVIGATION_ICON_SIZE}
          fill={computeFillColor(pathname, href)}
        />
      );
  }
}

export default BottomNavbarIconRenderer;
