import type { PointerEvent } from "react";
import { useNavigate } from "react-router";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { ArrowRight, Globe, ShieldCheck, Sparkles, Zap } from "lucide-react";

import { Button } from "@/components/ui/button";

const HEADING = ["The", "Story", "Behind"];

const TRUST = [
  { label: "Bank-level Security", icon: ShieldCheck },
  { label: "Global Network", icon: Globe },
  { label: "Fast Transactions", icon: Zap },
];

const PARTICLES = [
  { top: "18%", left: "12%", size: 8, duration: 5 },
  { top: "28%", left: "84%", size: 12, duration: 7 },
  { top: "68%", left: "8%", size: 10, duration: 6 },
  { top: "76%", left: "78%", size: 7, duration: 4.5 },
  { top: "14%", left: "62%", size: 6, duration: 5.5 },
  { top: "84%", left: "36%", size: 9, duration: 6.5 },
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

const AboutHero = () => {
  const navigate = useNavigate();
  const reduce = useReducedMotion();

  // Glow that follows the mouse
  const mouseX = useMotionValue(-500);
  const mouseY = useMotionValue(-500);
  const spotlight = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  // Content drifts up and fades as you scroll away
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, -80]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.2]);

  return (
    <section
      onPointerMove={handlePointerMove}
      className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-background py-20 px-4"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        {[
          "size-[500px] md:size-[800px] lg:size-[1000px] border-primary/10",
          "size-[350px] md:size-[600px] lg:size-[800px] border-dashed border-primary/20",
        ].map((ring, i) => (
          <motion.div
            key={ring}
            animate={reduce ? undefined : { rotate: i ? -360 : 360 }}
            transition={{
              duration: 50 + i * 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className={`absolute rounded-full border ${ring}`}
          >
            <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-primary/70 shadow-[0_0_20px] shadow-primary" />
          </motion.div>
        ))}

        <motion.div
          animate={reduce ? undefined : { scale: [1, 1.25, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute size-[400px] md:size-[600px] bg-primary/10 rounded-full blur-[100px]"
        />

        <motion.div
          style={{ maskImage: spotlight, WebkitMaskImage: spotlight }}
          className="absolute inset-0 text-primary/30 bg-[radial-gradient(currentColor_1.5px,transparent_1.5px)] bg-[size:24px_24px]"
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

      {/* Content */}
      <motion.div
        style={reduce ? undefined : { y, opacity }}
        className="container relative z-10 mx-auto max-w-6xl"
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center text-center space-y-8"
        >
          <motion.div
            variants={rise}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs md:text-sm font-bold tracking-wider uppercase"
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
            <span>Redefining Digital Payments</span>
          </motion.div>

          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1]">
              {HEADING.map((word) => (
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
                className="relative inline-block px-2 text-primary italic"
              >
                DW
                {/* Underline draws itself */}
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
            </h1>

            <motion.p
              variants={rise}
              className="mx-auto max-w-3xl text-muted-foreground text-lg md:text-xl leading-relaxed"
            >
              DW is a secure, user-friendly digital wallet platform designed for
              seamless financial transactions. Empowering millions through
              innovative technology and borderless connectivity.
            </motion.p>
          </div>

          <motion.div
            variants={rise}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Button
              size="lg"
              onClick={() => navigate("/feature")}
              className="relative overflow-hidden h-12 lg:h-14 px-8 text-md font-bold rounded-lg shadow-lg shadow-primary/20 transition-all hover:shadow-primary/40 active:scale-95 group"
            >
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
              Explore Features
              <ArrowRight className="ml-2 size-5 group-hover:translate-x-1 transition-transform" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate("/contact")}
              className="h-12 lg:h-14 px-8 text-md font-semibold rounded-lg border-primary/20 hover:bg-primary/5 transition-all"
            >
              Our Mission
            </Button>
          </motion.div>

          <motion.div
            variants={container}
            className="pt-12 flex flex-wrap justify-center gap-4"
          >
            {TRUST.map(({ label, icon: Icon }) => (
              <motion.div key={label} variants={rise}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 backdrop-blur text-muted-foreground hover:border-primary/40"
                >
                  <Icon className="text-primary size-5" />
                  <span className="text-sm font-medium">{label}</span>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutHero;
