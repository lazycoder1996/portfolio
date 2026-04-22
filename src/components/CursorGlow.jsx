import { motion, useMotionValue } from "framer-motion";

export default function CursorGlow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  window.onmousemove = (e) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <motion.div
      style={{
        position: "fixed",
        width: 300,
        height: 300,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(99,102,241,0.25), transparent)",
        pointerEvents: "none",
        x,
        y,
        translateX: "-50%",
        translateY: "-50%",
        zIndex: 0,
      }}
    />
  );
}
