import { useFocusable } from "@noriginmedia/norigin-spatial-navigation";
import { ReactNode } from "react";

interface GamepadFocusableProps {
  children: ReactNode;
  className?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  onEnterPress?: () => void;
  onEnterRelease?: () => void;
  onArrowPress?: (direction: "up" | "down" | "left" | "right") => void;
  focusable?: boolean;
}

export function GamepadFocusable({
  children,
  className,
  onFocus,
  onBlur,
  onEnterPress,
  onEnterRelease,
  onArrowPress,
  focusable = true,
}: GamepadFocusableProps) {
  const { ref, focused: _focused } = useFocusable({
    onFocus,
    onBlur,
    onEnterPress,
    onEnterRelease,
    onArrowPress: onArrowPress as any, // Type compatibility issue with spatial navigation library
    focusable,
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
