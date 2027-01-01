import IconName from "../types/bottomNavbar/IconName";

const hexColorRegex = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
function isHexColor(input: string) {
  return hexColorRegex.test(input);
}

export const HOME_NAVIGATION_URL = "/";
export const HOME_ICON: IconName = "house";

export const EXPERIENCES_NAVIGATION_URL = "/experiences";
export const EXPERIENCES_ICON: IconName = "route";

export const CONTACT_NAVIGATION_URL = "/contact";
export const CONTACT_ICON: IconName = "phone";

export const BOTTOM_NAVIGATION_ICON_SIZE =
  (process.env.NEXT_PUBLIC_BOTTOM_NAVIGATION_ICON_SIZE &&
    +process.env.NEXT_PUBLIC_BOTTOM_NAVIGATION_ICON_SIZE) ||
  24;
export const BOTTOM_NAVIGATION_FILL_COLOR =
  (process.env.NEXT_PUBLIC_BOTTOM_NAVIGATION_FILL_COLOR &&
    isHexColor(process.env.NEXT_PUBLIC_BOTTOM_NAVIGATION_FILL_COLOR) &&
    process.env.NEXT_PUBLIC_BOTTOM_NAVIGATION_FILL_COLOR) ||
  "#000";
