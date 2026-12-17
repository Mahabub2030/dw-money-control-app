import { motion, useReducedMotion, type Variants } from "framer-motion";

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

const UNDERLINE = "M3 12 Q 150 0 297 9";

const FAQHeader = () => {
  const reduce = useReducedMotion();

  return (
    <div className="relative text-center mb-16">
      {/* Background glow */}
      <motion.div
        animate={reduce ? undefined : { scale: [1, 1.4, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 inset-x-0 mx-auto w-40 h-40 bg-primary/15 blur-[100px] -z-10"
      />

      <motion.div variants={container} initial="hidden" animate="show">
        <motion.span
          variants={rise}
          className="text-primary font-bold tracking-[0.2em] uppercase text-xs mb-4 block"
        >
          Support Center
        </motion.span>

        <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight">
          <motion.span variants={rise} className="inline-block mr-[0.25em]">
            Frequently
          </motion.span>
          <motion.span variants={rise} className="inline-block mr-[0.25em]">
            Asked
          </motion.span>
          <motion.span
            variants={rise}
            className="relative inline-block text-primary"
          >
            Questions
            {/* Underline draws itself, then a light runs along it */}
            <svg
              aria-hidden
              viewBox="0 0 300 16"
              preserveAspectRatio="none"
              className="absolute -bottom-3 left-0 h-4 w-full overflow-visible"
            >
              <motion.path
                d={UNDERLINE}
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.7, ease: "easeInOut" }}
              />
              {!reduce && (
                <motion.path
                  d={UNDERLINE}
                  fill="none"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.15, pathOffset: 0, opacity: 0 }}
                  animate={{ pathOffset: [0, 0.85], opacity: [0, 0.8, 0] }}
                  transition={{
                    duration: 1.4,
                    delay: 2,
                    repeat: Infinity,
                    repeatDelay: 1.5,
                  }}
                />
              )}
            </svg>
          </motion.span>
        </h1>

        <motion.p
          variants={rise}
          className="max-w-2xl mx-auto mt-8 text-lg text-muted-foreground leading-relaxed"
        >
          Need help with DW? Find answers for users, agents, and admins in our
          comprehensive guide.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default FAQHeader;
