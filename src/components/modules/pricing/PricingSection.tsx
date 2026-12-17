import React, { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Check, Zap, Shield, Crown } from "lucide-react";

type Tier = {
  name: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  popular?: boolean;
  icon: React.ReactNode;
};

const tiers: Tier[] = [
  {
    name: "Basic",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "For casual users to start sending & receiving money.",
    icon: <Zap className="w-6 h-6 text-primary" />,
    features: [
      "Wallet creation",
      "Send money up to $500/month",
      "View transaction history",
      "Standard support",
    ],
  },
  {
    name: "Pro",
    monthlyPrice: 9.99,
    yearlyPrice: 99,
    description: "For regular users who want more transaction limits.",
    popular: true,
    icon: <Crown className="w-6 h-6 text-primary-foreground" />,
    features: [
      "All Basic features",
      "Send money up to $5,000/month",
      "Priority 24/7 support",
      "Access to analytics dashboard",
      "Zero fees on first 5 monthly txns",
    ],
  },
  {
    name: "Enterprise",
    monthlyPrice: 29.99,
    yearlyPrice: 299,
    description: "For businesses or high-volume users.",
    icon: <Shield className="w-6 h-6 text-primary" />,
    features: [
      "All Pro features",
      "Unlimited transactions",
      "Dedicated account manager",
      "Advanced reporting & Export",
      "Custom API Access",
    ],
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 60, filter: "blur(8px)" },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
  hover: {
    y: -12,
    transition: { type: "spring", stiffness: 250, damping: 18 },
  },
};

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
};

const featureVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0 },
};

const PricingSection = () => {
  const reduce = useReducedMotion();
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section className="py-20 bg-background">
      <div className="w-11/12 md:w-11/12 lg:w-11/12 xl:container mx-auto">
        {/* Header */}
        <section className="relative pb-10 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
            <motion.div
              animate={reduce ? undefined : { scale: [1, 1.3, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[-10%] inset-x-0 mx-auto w-[600px] h-[300px] bg-primary/10 rounded-[100%] blur-[120px]"
            />
          </div>

          <div className="container mx-auto">
            <div className="text-center mb-16">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-6"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Flexible Pricing
              </motion.div>

              {/* Titles */}
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl lg:text-7xl font-black tracking-tight text-foreground leading-[1.1]"
              >
                Ready to scale your <br />
                <span className="relative inline-block px-2 text-primary italic">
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
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 1,
                        delay: 0.5,
                        ease: "easeInOut",
                      }}
                    />
                  </svg>
                </span>{" "}
                wallet?
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
              >
                Choose a plan that fits your personal or business needs. No
                hidden fees, cancel anytime.
              </motion.p>

              {/* Monthly/Yearly Toggle - Modern SaaS Style */}
              <div className="mt-12 flex justify-center items-center">
                <div className="bg-secondary/50 backdrop-blur-sm p-1.5 rounded-2xl border border-border flex items-center gap-2">
                  <button
                    onClick={() => setIsYearly(false)}
                    className={`relative px-6 py-2.5 rounded-md text-sm font-bold transition-colors duration-300 ${
                      !isYearly
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {!isYearly && (
                      <motion.span
                        layoutId="billing-pill"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-md bg-primary shadow-lg shadow-primary/20"
                      />
                    )}
                    <span className="relative">Monthly</span>
                  </button>
                  <button
                    onClick={() => setIsYearly(true)}
                    className={`relative px-6 py-2.5 rounded-md text-sm font-bold transition-colors duration-300 ${
                      isYearly
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isYearly && (
                      <motion.span
                        layoutId="billing-pill"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-md bg-primary shadow-lg shadow-primary/20"
                      />
                    )}
                    <span className="relative">Yearly</span>
                    {/* Save Badge */}
                    <motion.span
                      animate={reduce ? undefined : { rotate: [0, -8, 8, 0] }}
                      transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }}
                      className="absolute -top-3 -right-3 px-2 py-0.5 rounded-lg bg-chart-2 text-[10px] text-black font-black uppercase shadow-sm"
                    >
                      -17%
                    </motion.span>
                  </button>
                </div>
              </div>

              {/* Trust Indicators */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 text-xs text-muted-foreground/60 font-medium uppercase tracking-tighter"
              >
                Trusted by 50,000+ users worldwide
              </motion.p>
            </div>
          </div>
        </section>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              whileHover="hover"
              viewport={{ once: true, amount: 0.2 }}
              className={`relative flex flex-col p-8 rounded-3xl border transition-[box-shadow,border-color] duration-300 ${
                tier.popular
                  ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/20 border-primary lg:-my-3 z-10"
                  : "bg-card text-card-foreground border-border hover:border-primary/50 shadow-sm"
              }`}
            >
              {tier.popular && !reduce && (
                <motion.div
                  aria-hidden
                  animate={{ opacity: [0.2, 0.6, 0.2] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -inset-1 -z-10 rounded-[1.75rem] bg-primary blur-xl"
                />
              )}

              {tier.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-foreground text-background text-[10px] font-bold uppercase tracking-widest py-1.5 px-4 rounded-full shadow-xl">
                  Most Popular
                </div>
              )}

              <div
                className={`w-12 h-12 rounded-2xl mb-6 flex items-center justify-center ${
                  tier.popular ? "bg-white/20" : "bg-primary/10"
                }`}
              >
                {tier.icon}
              </div>

              <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
              <p
                className={`text-sm mb-6 ${
                  tier.popular
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground"
                }`}
              >
                {tier.description}
              </p>

              <div className="mb-8">
                <span className="inline-flex overflow-hidden align-bottom text-4xl font-black tabular-nums">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={isYearly ? "year" : "month"}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      ${isYearly ? tier.yearlyPrice : tier.monthlyPrice}
                    </motion.span>
                  </AnimatePresence>
                </span>
                <span
                  className={`text-sm font-medium ${
                    tier.popular
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground"
                  }`}
                >
                  /{isYearly ? "year" : "month"}
                </span>
              </div>

              <motion.ul
                variants={listVariants}
                className="space-y-4 mb-8 flex-grow"
              >
                {tier.features.map((feature) => (
                  <motion.li
                    variants={featureVariants}
                    key={feature}
                    className="flex items-start gap-3 text-sm font-medium"
                  >
                    <Check
                      className={`w-5 h-5 shrink-0 ${
                        tier.popular ? "text-white" : "text-primary"
                      }`}
                      strokeWidth={3}
                    />
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <button
                className={`group relative overflow-hidden w-full py-3 px-6 rounded-lg font-bold transition-all duration-300 active:scale-95 ${
                  tier.popular
                    ? "bg-white text-primary hover:bg-opacity-90 shadow-lg shadow-black/10"
                    : "bg-primary text-primary-foreground hover:shadow-lg hover:shadow-primary/30"
                }`}
              >
                <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-current to-transparent opacity-20" />
                Get Started Now
              </button>
            </motion.div>
          ))}
        </div>

        {/* Trust Note */}
        <p className="text-center mt-12 text-muted-foreground text-sm italic">
          * Prices are in USD. No hidden fees. Cancel anytime.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
