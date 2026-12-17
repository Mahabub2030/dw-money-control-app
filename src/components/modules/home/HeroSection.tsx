import { useEffect, useState, type PointerEvent } from "react";
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Globe,
  QrCode,
  Send,
  ShieldCheck,
  Smartphone,
  Wallet,
  Zap,
} from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/Logo";
import { useGetMeQuery } from "@/redux/features/auth/auth.api";

const WORDS = ["Anywhere.", "Anytime.", "Instantly.", "Securely."];

const ACTIONS = [
  { label: "Send", icon: Send },
  { label: "Cash Out", icon: Wallet },
  { label: "Recharge", icon: Smartphone },
  { label: "Scan", icon: QrCode },
];

const TRANSACTIONS = [
  { id: 1, name: "Salary", amount: 1250, time: "Just now" },
  { id: 2, name: "Coffee Shop", amount: -8.5, time: "2m ago" },
  { id: 3, name: "From Rahim", amount: 320, time: "1h ago" },
  { id: 4, name: "Electric Bill", amount: -74, time: "3h ago" },
  { id: 5, name: "Mobile Recharge", amount: -15, time: "5h ago" },
];

const BARS = [35, 55, 40, 70, 50, 85, 65, 95];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Balance that counts up from zero on first load */
const Balance = ({ value }: { value: number }) => {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, value, {
      duration: reduce ? 0 : 2,
      delay: reduce ? 0 : 0.6,
      ease: "easeOut",
      onUpdate: setDisplay,
    });
    return () => controls.stop();
  }, [value, reduce]);

  return (
    <p className="text-2xl font-bold tabular-nums">
      $
      {display.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}
    </p>
  );
};

/** Live-looking feed: a new transaction slides in every few seconds */
const TransactionFeed = () => {
  const reduce = useReducedMotion();
  const [start, setStart] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(
      () =>
        setStart((s) => (s + TRANSACTIONS.length - 1) % TRANSACTIONS.length),
      2500,
    );
    return () => window.clearInterval(id);
  }, [reduce]);

  const visible = [0, 1, 2].map(
    (i) => TRANSACTIONS[(start + i) % TRANSACTIONS.length],
  );

  return (
    <div className="flex flex-col gap-2 h-[156px] overflow-hidden">
      <AnimatePresence initial={false} mode="popLayout">
        {visible.map((tx) => {
          const incoming = tx.amount > 0;
          const Icon = incoming ? ArrowDownLeft : ArrowUpRight;
          return (
            <motion.div
              key={tx.id}
              layout
              initial={{ opacity: 0, y: -24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 26 }}
              className="flex items-center gap-3 rounded-xl bg-white/5 p-2"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  incoming
                    ? "bg-green-500/15 text-green-400"
                    : "bg-white/10 text-white/70"
                }`}
              >
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate">{tx.name}</p>
                <p className="text-[10px] text-white/40">{tx.time}</p>
              </div>
              <p
                className={`text-xs font-bold ${incoming ? "text-green-400" : "text-white"}`}
              >
                {incoming ? "+" : "-"}${Math.abs(tx.amount).toFixed(2)}
              </p>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};

const HeroSection = () => {
  const navigate = useNavigate();
  const { data: userData } = useGetMeQuery(undefined);
  const reduce = useReducedMotion();
  const [word, setWord] = useState(0);

  // Rotating headline word
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(
      () => setWord((w) => (w + 1) % WORDS.length),
      2600,
    );
    return () => window.clearInterval(id);
  }, [reduce]);

  // 3D tilt that follows the mouse
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), {
    stiffness: 120,
    damping: 15,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 15,
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    mx.set(0);
    my.set(0);
  };

  const float = (distance: number, duration: number) =>
    reduce
      ? {}
      : {
          animate: { y: [0, distance, 0] },
          transition: {
            duration,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
        };

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-background pt-10 pb-20">
      {/* Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          alt=""
          src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/patterns/square-alt-grid.svg"
          className="h-full w-full object-cover opacity-40 dark:opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"
        />
        <motion.div
          animate={reduce ? undefined : { x: [0, 80, 0], y: [0, -40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/15 rounded-full blur-[120px]"
        />
        <motion.div
          animate={reduce ? undefined : { x: [0, -80, 0], y: [0, 50, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/25 rounded-full blur-[120px]"
        />
      </div>

      <div className="w-11/12 xl:container relative z-10 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div
              variants={item}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Trusted by 1M+ active users</span>
            </motion.div>

            <motion.h1
              variants={item}
              className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6"
            >
              Your Money, <br />
              <span className="relative inline-block text-primary">
                Your Control
                {/* Underline draws itself, then a light runs along it */}
                <svg
                  aria-hidden
                  viewBox="0 0 300 16"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-4 w-full overflow-visible"
                >
                  <motion.path
                    d="M3 12 Q 150 0 297 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: 1.2,
                      delay: 0.9,
                      ease: "easeInOut",
                    }}
                  />
                  {!reduce && (
                    <motion.path
                      d="M3 12 Q 150 0 297 9"
                      fill="none"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={{ pathLength: 0.15, pathOffset: 0, opacity: 0 }}
                      animate={{ pathOffset: [0, 0.85], opacity: [0, 0.8, 0] }}
                      transition={{
                        duration: 1.4,
                        delay: 2.2,
                        repeat: Infinity,
                        repeatDelay: 1.5,
                      }}
                    />
                  )}
                </svg>
              </span>
              <br />
              <span className="relative block h-[1.2em] overflow-hidden text-foreground/80">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={WORDS[word]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-0"
                  >
                    {WORDS[word]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="max-w-xl text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed"
            >
              Experience the next generation of digital finance. Secure,
              lightning-fast transactions for all your daily needs with{" "}
              <span className="font-bold text-foreground">DW</span>.
            </motion.p>

            <motion.div
              variants={item}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                onClick={() =>
                  navigate(userData?.data?.email ? "/user" : "/login")
                }
                className="relative overflow-hidden h-12 lg:h-14 px-10 text-md font-bold rounded-md shadow-lg shadow-primary/30 active:scale-95 transition-all group"
              >
                {/* Shine sweep on hover */}
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/feature")}
                className="h-12 lg:h-14 px-10 text-md font-semibold rounded-md border-primary/20 hover:bg-primary/5 group"
              >
                Learn more
                <ExternalLink className="ml-2 w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </Button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-12 flex items-center gap-8 border-t border-border pt-8"
            >
              <div>
                <p className="text-2xl font-bold">99.9%</p>
                <p className="text-sm text-muted-foreground">Uptime Rate</p>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <p className="text-2xl font-bold">0.01s</p>
                <p className="text-sm text-muted-foreground">Tx Speed</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <div
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            className="relative flex items-center justify-center py-6 [perspective:1200px]"
          >
            {/* Orbit rings */}
            {[420, 540].map((size, i) => (
              <motion.div
                key={size}
                aria-hidden
                animate={reduce ? undefined : { rotate: i ? -360 : 360 }}
                transition={{
                  duration: 30 + i * 15,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{ width: size, height: size }}
                className="absolute rounded-full border border-dashed border-primary/15 pointer-events-none"
              >
                <span className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_20px] shadow-primary" />
              </motion.div>
            ))}

            {/* Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 70,
                damping: 14,
                delay: 0.3,
              }}
              style={{ rotateX, rotateY }}
              className="relative z-20 w-[280px] h-[580px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl shadow-primary/20 overflow-hidden text-white"
            >
              <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-black" />
              <div className="p-5 pt-12 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <Logo className="w-8 h-8" />
                  <div className="w-8 h-8 rounded-full bg-primary/30" />
                </div>

                <div className="bg-primary rounded-2xl p-4 text-primary-foreground">
                  <p className="text-xs opacity-80">Current Balance</p>
                  <Balance value={24500} />
                  <div className="mt-2 flex items-end gap-1 h-10">
                    {BARS.map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.8 + i * 0.08, type: "spring" }}
                        className="flex-1 rounded-sm bg-primary-foreground/40"
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {ACTIONS.map(({ label, icon: Icon }, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1 + i * 0.1, type: "spring" }}
                      whileHover={{ y: -4 }}
                      className="flex flex-col items-center gap-1"
                    >
                      <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] text-white/60">{label}</span>
                    </motion.div>
                  ))}
                </div>

                <p className="text-xs font-bold text-white/60">
                  Recent Activity
                </p>
                <TransactionFeed />
              </div>
            </motion.div>

            {/* Success Notification Card */}
            <motion.div
              {...float(-15, 4)}
              className="absolute top-2 right-0 lg:right-6 z-30 bg-card/95 backdrop-blur-md border border-border p-3 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3 w-48 sm:w-60"
            >
              <div className="relative w-10 h-10 shrink-0 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                {!reduce && (
                  <span className="absolute inset-0 rounded-full bg-green-500/20 animate-ping" />
                )}
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase font-bold">
                  Success Transfer
                </p>
                <p className="text-sm font-bold">+$1,250.00</p>
              </div>
            </motion.div>

            {/* Global Access Card */}
            <motion.div
              {...float(20, 5)}
              className="absolute bottom-10 left-0 lg:-left-4 z-30 bg-card/95 backdrop-blur-md border border-border p-3 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3 w-48 sm:w-56"
            >
              <motion.div
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 shrink-0 rounded-full bg-primary/20 flex items-center justify-center text-primary"
              >
                <Globe className="w-5 h-5" />
              </motion.div>
              <div>
                <p className="text-xs text-muted-foreground font-bold">
                  Global Access
                </p>
                <p className="text-sm font-bold">150+ Countries</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
