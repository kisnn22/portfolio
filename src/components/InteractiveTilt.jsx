import { animate, motion, useMotionValue, useTransform } from "framer-motion";

export default function InteractiveTilt({
  as = "div",
  children,
  className,
  style,
  whileHover,
  maxTilt = 8,
  hoverScale = 1.015,
  ...motionProps
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    animate(mouseX, 0, { duration: 0.35 });
    animate(mouseY, 0, { duration: 0.35 });
  };

  const mergedWhileHover =
    whileHover && typeof whileHover === "object"
      ? { ...whileHover, scale: whileHover.scale ?? hoverScale }
      : { scale: hoverScale };

  const MotionTag = motion[as] || motion.div;

  return (
    <MotionTag
      {...motionProps}
      className={className}
      whileHover={mergedWhileHover}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        transformPerspective: 1200,
      }}
    >
      {children}
    </MotionTag>
  );
}
