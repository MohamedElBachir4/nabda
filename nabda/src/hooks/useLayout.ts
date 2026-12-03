import { Platform, useWindowDimensions } from "react-native";
import { theme } from "../constants/theme";

/** Responsive layout info shared by the app shell and screens. */
export function useLayout() {
  const { width, height } = useWindowDimensions();
  const isDesktop = Platform.OS === "web" && width >= theme.layout.desktopBreakpoint;
  const contentWidth = isDesktop ? width - theme.layout.sidebarWidth : width;
  const isWide = contentWidth >= 760;
  return { width, height, isDesktop, contentWidth, isWide };
}
