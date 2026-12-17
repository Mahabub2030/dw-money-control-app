import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Sparkles } from "lucide-react";

const LINE_ONE = ["Powerful", "Features", "of"];

const PARTICLES = [
  { top: "15%", left: "14%", size: 8, duration: 5 },
  { top: "22%", left: "83%", size: 11, duration: 7 },
  { top: "70%", left: "9%", size: 9, duration: 6 },
  { top: "65%", left: "88%", size: 7, duration: 4.5 },
];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const FeaturesHeader = () => {
  const reduce = useReducedMotion();

  return (
    <section className="relative pb-16 md:pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <motion.div
          animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-20%] inset-x-0 mx-auto size-[400px] md:size-[600px] bg-primary/10 rounded-full blur-[100px]"
        />
        {PARTICLES.map((p) => (
          <motion.span
            key={p.left}
            style={{ top: p.top, left: p.left, width: p.size, height: p.size }}
            animate={
              reduce ? undefined : { y: [0, -25, 0], opacity: [0.2, 0.8, 0.2] }
            }
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-primary/50"
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-6xl text-center"
        >
          {/* Badge */}
          <motion.div
            variants={rise}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-bold tracking-wider uppercase mb-6"
          >
            <motion.span
              animate={
                reduce
                  ? undefined
                  : { rotate: [0, 20, -20, 0], scale: [1, 1.2, 1] }
              }
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            >
              <Sparkles className="size-4" />
            </motion.span>
            <span>Powering Your Finances</span>
          </motion.div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
            {LINE_ONE.map((word) => (
              <motion.span
                key={word}
                variants={rise}
                className="inline-block mr-[0.25em]"
              >
                {word}
              </motion.span>
            ))}
            <br />
            <motion.span
              variants={rise}
              className="relative inline-block px-2 mr-[0.15em] text-primary italic"
            >
              DW
              <svg
                aria-hidden
                viewBox="0 0 100 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-3 w-full"
              >
                <motion.path
                  d="M2 9 Q 50 1 98 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.9, ease: "easeInOut" }}
                />
              </svg>
            </motion.span>
            <motion.span variants={rise} className="inline-block">
              Ecosystem
            </motion.span>
          </h1>

          {/* Description */}
          <motion.p
            variants={rise}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
          >
            Secure, role-based, and scalable features built for users, agents,
            and admins. Experience real-world workflows with bank-level security
            and a mobile-first design.
          </motion.p>

          {/* Bottom line with a moving shine */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative h-1.5 bg-primary rounded-full mx-auto mt-10 overflow-hidden"
          >
            {!reduce && (
              <motion.span
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
                className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              />
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesHeader;
