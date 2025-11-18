/* eslint-disable no-console */
import { useCallback, useEffect, useRef } from "react";

export function GamepadEvents() {
  const gamepadsRef = useRef<Gamepad[]>([]);
  const lastButtonStates = useRef<Record<string, boolean>>({});
  const animationFrameRef = useRef<number>();

  // Function to simulate keyboard events
  const simulateKeyPress = (
    key: string,
    eventType: "keydown" | "keyup" = "keydown",
  ) => {
    const event = new KeyboardEvent(eventType, {
      key,
      bubbles: true,
      cancelable: true,
    });
    document.dispatchEvent(event);
  };

  // Function to simulate keydown followed by keyup for button presses
  const simulateKeyTap = useCallback((key: string) => {
    simulateKeyPress(key, "keydown");
    // Small delay then release
    setTimeout(() => simulateKeyPress(key, "keyup"), 50);
  }, []);

  // Poll gamepads and handle input
  const pollGamepads = useCallback(() => {
    const gamepads = navigator.getGamepads();
    gamepadsRef.current = Array.from(gamepads).filter(Boolean) as Gamepad[];

    gamepadsRef.current.forEach((gamepad) => {
      // D-pad (using axes 6 and 7 for d-pad, common in many controllers)
      const dpadUp = gamepad.axes[7] < -0.5;
      const dpadDown = gamepad.axes[7] > 0.5;
      const dpadLeft = gamepad.axes[6] < -0.5;
      const dpadRight = gamepad.axes[6] > 0.5;

      if (dpadUp && !lastButtonStates.current["dpad-up"]) {
        simulateKeyTap("ArrowUp");
      }
      if (dpadDown && !lastButtonStates.current["dpad-down"]) {
        simulateKeyTap("ArrowDown");
      }
      if (dpadLeft && !lastButtonStates.current["dpad-left"]) {
        simulateKeyTap("ArrowLeft");
      }
      if (dpadRight && !lastButtonStates.current["dpad-right"]) {
        simulateKeyTap("ArrowRight");
      }

      // Face buttons (standard Xbox/PS layout)
      if (gamepad.buttons[0]?.pressed && !lastButtonStates.current.a) {
        simulateKeyTap("Enter"); // A button - Select/activate
      }
      if (gamepad.buttons[1]?.pressed && !lastButtonStates.current.b) {
        simulateKeyTap("Escape"); // B button - Back
      }
      if (gamepad.buttons[2]?.pressed && !lastButtonStates.current.x) {
        simulateKeyTap(" "); // X button - Play/pause
      }
      if (gamepad.buttons[3]?.pressed && !lastButtonStates.current.y) {
        simulateKeyTap("c"); // Y button - Toggle captions
      }

      // Shoulder buttons
      if (gamepad.buttons[4]?.pressed && !lastButtonStates.current.lb) {
        simulateKeyTap("["); // LB - Subtitle delay decrease
      }
      if (gamepad.buttons[5]?.pressed && !lastButtonStates.current.rb) {
        simulateKeyTap("]"); // RB - Subtitle delay increase
      }

      // Start/Select buttons
      if (gamepad.buttons[9]?.pressed && !lastButtonStates.current.start) {
        simulateKeyTap("f"); // Start - Toggle fullscreen
      }
      if (gamepad.buttons[8]?.pressed && !lastButtonStates.current.select) {
        simulateKeyTap("m"); // Select - Toggle mute
      }

      // Analog stick navigation (for finer control)
      const deadzone = 0.5;
      if (Math.abs(gamepad.axes[1]) > deadzone) {
        const direction = gamepad.axes[1] > 0 ? "ArrowDown" : "ArrowUp";
        if (!lastButtonStates.current[`stick-${direction}`]) {
          simulateKeyTap(direction);
          lastButtonStates.current[`stick-${direction}`] = true;
          setTimeout(() => {
            lastButtonStates.current[`stick-${direction}`] = false;
          }, 150); // Prevent rapid firing
        }
      }
      if (Math.abs(gamepad.axes[0]) > deadzone) {
        const direction = gamepad.axes[0] > 0 ? "ArrowRight" : "ArrowLeft";
        if (!lastButtonStates.current[`stick-${direction}`]) {
          simulateKeyTap(direction);
          lastButtonStates.current[`stick-${direction}`] = true;
          setTimeout(() => {
            lastButtonStates.current[`stick-${direction}`] = false;
          }, 150); // Prevent rapid firing
        }
      }

      // Update last button states
      lastButtonStates.current = {
        "dpad-up": dpadUp,
        "dpad-down": dpadDown,
        "dpad-left": dpadLeft,
        "dpad-right": dpadRight,
        a: gamepad.buttons[0]?.pressed || false,
        b: gamepad.buttons[1]?.pressed || false,
        x: gamepad.buttons[2]?.pressed || false,
        y: gamepad.buttons[3]?.pressed || false,
        lb: gamepad.buttons[4]?.pressed || false,
        rb: gamepad.buttons[5]?.pressed || false,
        select: gamepad.buttons[8]?.pressed || false,
        start: gamepad.buttons[9]?.pressed || false,
      };
    });

    animationFrameRef.current = requestAnimationFrame(pollGamepads);
  }, [simulateKeyTap]);

  useEffect(() => {
    const handleGamepadConnected = (e: GamepadEvent) => {
      console.log("🎮 Gamepad connected:", e.gamepad.id);
      if (!animationFrameRef.current) {
        pollGamepads();
      }
    };

    const handleGamepadDisconnected = (e: GamepadEvent) => {
      console.log("🎮 Gamepad disconnected:", e.gamepad.id);
      gamepadsRef.current = gamepadsRef.current.filter(
        (gp) => gp.index !== e.gamepad.index,
      );
      if (gamepadsRef.current.length === 0 && animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = undefined;
      }
    };

    window.addEventListener("gamepadconnected", handleGamepadConnected);
    window.addEventListener("gamepaddisconnected", handleGamepadDisconnected);

    // Start polling if gamepads are already connected
    const initialGamepads = navigator.getGamepads();
    if (Array.from(initialGamepads).some(Boolean)) {
      pollGamepads();
    }

    return () => {
      window.removeEventListener("gamepadconnected", handleGamepadConnected);
      window.removeEventListener(
        "gamepaddisconnected",
        handleGamepadDisconnected,
      );
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [pollGamepads]);

  return null;
}
