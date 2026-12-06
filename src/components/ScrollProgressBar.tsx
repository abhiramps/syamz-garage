import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[2.5px] bg-gradient-to-r from-[#E11D2A] via-[#FF3B47] to-[#E11D2A] origin-left rtl:origin-right sm:shadow-[0_0_10px_rgba(225,29,42,0.75)] will-change-transform pointer-events-none"
    />
  );
}
