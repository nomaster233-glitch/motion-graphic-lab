
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from "remotion";

export const MotionVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleProgress = spring({
    frame: frame - 15,
    fps,
    config: {
      damping: 14,
      stiffness: 100,
    },
  });

  const subtitleProgress = spring({
    frame: frame - 65,
    fps,
    config: {
      damping: 15,
    },
  });

  const circleX = interpolate(
    frame,
    [0, 450],
    [-200, 800],
    {
      extrapolateRight: "clamp",
    }
  );

  const rotation = interpolate(frame, [0, 450], [0, 360]);

  const exitOpacity = interpolate(
    frame,
    [410, 449],
    [1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#080D1A",
        color: "white",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Background circle */}
      <div
        style={{
          position: "absolute",
          width: 650,
          height: 650,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, #173B69 0%, #080D1A 70%)",
          left: circleX,
          top: 350,
          opacity: 0.65,
          transform: `rotate(${rotation}deg)`,
        }}
      />

      {/* Decorative circle */}
      <div
        style={{
          position: "absolute",
          width: 24,
          height: 24,
          borderRadius: "50%",
          backgroundColor: "#FF9B54",
          top: 400,
          right: 130,
          transform: `scale(${1 + Math.sin(frame / 12) * 0.2})`,
        }}
      />

      {/* Main title */}
      <div
        style={{
          fontSize: 100,
          fontWeight: 900,
          letterSpacing: -5,
          textAlign: "center",
          lineHeight: 1.1,
          transform: `translateY(${interpolate(
            titleProgress,
            [0, 1],
            [180, 0]
          )}px)`,
          opacity: titleProgress * exitOpacity,
        }}
      >
        THINK
        <br />
        BEYOND
        <br />
        LIMITS.
      </div>

      {/* Subtitle */}
      <div
        style={{
          marginTop: 55,
          fontSize: 29,
          letterSpacing: 5,
          color: "#FF9B54",
          opacity: subtitleProgress * exitOpacity,
          transform: `translateY(${interpolate(
            subtitleProgress,
            [0, 1],
            [40, 0]
          )}px)`,
        }}
      >
        CREATE YOUR OWN WORLD
      </div>

      {/* Bottom label */}
      <div
        style={{
          position: "absolute",
          bottom: 100,
          fontSize: 20,
          letterSpacing: 7,
          color: "#8493AD",
          opacity: exitOpacity,
        }}
      >
        MOTION GRAPHIC EXPERIMENT 001
      </div>
    </AbsoluteFill>
  );
};
