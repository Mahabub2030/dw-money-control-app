import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Mail, MessageSquare, PhoneCall } from "lucide-react";

const HEADING = ["Let's", "build", "the", "future", "of"];

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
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

const ContactHero = () => {
  const reduce = useReducedMotion();

  return (
    <section className="relative py-20 overflow-hidden bg-background">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 z-0">
        {/* Subtle Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg stroke='%2300B14F' stroke-width='1'%3E%3Cpath d='M36 34v-1h-2v1h-1v2h1v1h2v-1h1v-2h-1zM24 24v-1h-2v1h-1v2h1v1h2v-1h1v-2h-1z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        {/* Floating Blobs */}
        <motion.div
          animate={reduce ? undefined : { x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={reduce ? undefined : { x: [0, -40, 0], y: [0, 50, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-24 -right-24 w-80 h-80 bg-chart-2/10 rounded-full blur-3xl"
        />
      </div>

      <div className="relative z-10 w-11/12 md:w-11/12 lg:w-11/12 xl:container mx-auto">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="text-center"
        >
          {/* Top Badge */}
          <motion.div
            variants={rise}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground border border-primary/20 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider">
              Get in touch
            </span>
          </motion.div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-foreground mb-8">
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
              className="relative inline-block text-primary"
            >
              Digital Finance
              {/* Underline draws itself, then a light runs along it */}
              <svg
                aria-hidden
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute -bottom-3 left-0 h-4 w-full overflow-visible"
              >
                <motion.path
                  d="M3 12 Q 150 0 297 9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.9, ease: "easeInOut" }}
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
            </motion.span>
          </h1>

          {/* Subtext */}
          <motion.p
            variants={rise}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12"
          >
            Have questions, need support, or want to explore business
            opportunities? Our DW expert team is here to help you scale your
            wallet experience.
          </motion.p>

          {/* Quick Contact Cards */}
          <motion.div
            variants={container}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {[
              {
                icon: <Mail />,
                label: "Email Us",
                value: "support@DW.com",
              },
              {
                icon: <MessageSquare />,
                label: "Live Chat",
                value: "Available 24/7",
              },
              {
                icon: <PhoneCall />,
                label: "Call Now",
                value: "+880 123 456 789",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                variants={rise}
                whileHover={{ y: -8, scale: 1.03 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-[border-color,box-shadow] duration-300 group"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  {item.icon}
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-muted-foreground uppercase">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactHero;
