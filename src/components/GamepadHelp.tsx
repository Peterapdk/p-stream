import { useEffect, useState } from "react";

import { Button } from "@/components/buttons/Button";
import { GamepadFocusable } from "@/utils/GamepadFocusable";

export function GamepadHelp() {
  const [showHelp, setShowHelp] = useState(false);
  const [gamepadConnected, setGamepadConnected] = useState(false);
  const [gamepadId, setGamepadId] = useState<string>("");

  useEffect(() => {
    const checkGamepads = () => {
      const gamepads = navigator.getGamepads();
      const connectedGamepad = Array.from(gamepads).find(Boolean);
      setGamepadConnected(!!connectedGamepad);
      setGamepadId(connectedGamepad?.id || "");
    };

    const handleGamepadConnected = () => checkGamepads();
    const handleGamepadDisconnected = () => checkGamepads();

    window.addEventListener("gamepadconnected", handleGamepadConnected);
    window.addEventListener("gamepaddisconnected", handleGamepadDisconnected);

    // Initial check
    checkGamepads();

    return () => {
      window.removeEventListener("gamepadconnected", handleGamepadConnected);
      window.removeEventListener(
        "gamepaddisconnected",
        handleGamepadDisconnected,
      );
    };
  }, []);

  if (!showHelp) {
    return (
      <GamepadFocusable>
        <Button onClick={() => setShowHelp(true)} theme="secondary">
          🎮 Gamepad Help
        </Button>
      </GamepadFocusable>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center p-4">
      <div className="bg-dropdown-background rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-white">🎮 Gamepad Controls</h2>
          <GamepadFocusable>
            <Button onClick={() => setShowHelp(false)} theme="secondary">
              ✕ Close
            </Button>
          </GamepadFocusable>
        </div>

        <div className="space-y-4 text-white">
          <div>
            <h3 className="font-semibold mb-2">Navigation</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <strong>D-pad:</strong> Navigate between focusable elements
              </li>
              <li>
                <strong>Analog sticks:</strong> Alternative navigation
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Actions</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <strong>A button:</strong> Select/Enter (same as Enter key)
              </li>
              <li>
                <strong>B button:</strong> Back/Escape (same as Escape key)
              </li>
              <li>
                <strong>X button:</strong> Play/Pause (same as Spacebar)
              </li>
              <li>
                <strong>Y button:</strong> Toggle captions
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Video Controls</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <strong>Left Bumper (LB):</strong> Decrease subtitle delay
              </li>
              <li>
                <strong>Right Bumper (RB):</strong> Increase subtitle delay
              </li>
              <li>
                <strong>Start:</strong> Toggle fullscreen
              </li>
              <li>
                <strong>Select:</strong> Toggle mute
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Gamepad Status</h3>
            <div className="text-sm">
              <p>
                Status:{" "}
                <span
                  className={
                    gamepadConnected ? "text-green-400" : "text-red-400"
                  }
                >
                  {gamepadConnected ? "Connected" : "Disconnected"}
                </span>
              </p>
              {gamepadConnected && <p>Device: {gamepadId}</p>}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">How it Works</h3>
            <p className="text-sm text-gray-300">
              Gamepad navigation uses spatial navigation to automatically focus
              the nearest interactive element. Use the D-pad or analog sticks to
              move between buttons, links, and other focusable components. Press
              A to activate the focused element.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
