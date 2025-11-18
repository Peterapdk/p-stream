import { SpatialNavigation } from "@noriginmedia/norigin-spatial-navigation";
import { ReactNode, useEffect } from "react";

interface GamepadNavigationProviderProps {
  children: ReactNode;
}

export function GamepadNavigationProvider({
  children,
}: GamepadNavigationProviderProps) {
  useEffect(() => {
    // Initialize spatial navigation with gamepad-friendly settings
    SpatialNavigation.init({
      // Allow DOM node focusing for better accessibility
      shouldFocusDOMNode: true,
      // Throttle navigation to prevent rapid firing
      throttle: 100,
    });

    // Cleanup on unmount
    return () => {
      SpatialNavigation.destroy();
    };
  }, []);

  return children;
}
