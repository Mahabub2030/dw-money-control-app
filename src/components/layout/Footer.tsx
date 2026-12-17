import { Link } from "react-router";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  ArrowRight,
  ArrowUp,
} from "lucide-react";

import { Logo } from "../layout/Logo";

const footerLinks = {
  product: [
    { label: "About Us", href: "/about" },
    { label: "Features", href: "/feature" },
    { label: "Pricing", href: "/pricing" },
    { label: "Merchant API", href: "#" },
  ],
  support: [
    { label: "Help Center", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
    { label: "Security", href: "#" },
    { label: "System Status", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Compliance", href: "#" },
  ],
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.07,
    },
  },
};

const slide: Variants = {
  hidden: { opacity: 0, x: -14 },
  show: { opacity: 1, x: 0 },
};

/** Column heading with an underline that grows in */
const Heading = ({ children }: { children: string }) => (
  <h4 className="relative inline-block pb-2 text-sm font-bold uppercase tracking-widest text-foreground">
    {children}
    <motion.span
      aria-hidden
      variants={{
        hidden: { scaleX: 0 },
        show: { scaleX: 1, transition: { duration: 0.8, delay: 0.3 } },
      }}
      className="absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-full bg-primary"
    />
  </h4>
);

const Footer = () => {
  const reduce = useReducedMotion();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-card/30 border-t pt-16 pb-8 overflow-hidden">
      {/* Light running along the top border */}
      {!reduce && (
        <motion.div
          aria-hidden
          animate={{ left: ["-35%", "100%"] }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      )}

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <motion.div
          animate={reduce ? undefined : { x: [0, 120, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-10%] left-[-5%] w-72 h-72 bg-primary/10 rounded-full blur-[100px]"
        />
      </div>

      <div className="w-11/12 md:w-11/12 lg:w-11/12 xl:container mx-auto">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16"
        >
          {/* Brand & Description Column */}
          <motion.div variants={rise} className="lg:col-span-4 space-y-6">
            <Link
              to="/"
              className="flex items-center gap-1.5 sm:gap-2 transition-transform hover:scale-105 shrink-0"
            >
              <Logo className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10" />

              <div className="flex flex-col leading-none">
                <p className="text-lg sm:text-xl font-bold tracking-tight uppercase">
                  Digital<span className="text-primary">Wallet</span>
                </p>
                <span className="hidden sm:block text-[8px] lg:text-[10px] font-medium text-muted-foreground tracking-[0.1em] lg:tracking-[0.2em] uppercase">
                  Digital Wallet
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-sm">
              The next generation digital wallet for secure, instant, and
              borderless transactions. Empowering your financial freedom
              anytime, anywhere.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-all hover:translate-x-1 cursor-pointer">
                <Mail size={18} className="text-primary" />
                <span>support@DW.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground hover:text-primary transition-all hover:translate-x-1 cursor-pointer">
                <Phone size={18} className="text-primary" />
                <span>+880 123 456 789</span>
              </div>
            </div>
          </motion.div>

          {/* Links Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Product Links */}
            <motion.div variants={rise} className="space-y-5">
              <Heading>Product</Heading>
              <ul className="space-y-3">
                {footerLinks.product.map((link) => (
                  <motion.li key={link.label} variants={slide}>
                    <Link
                      to={link.href}
                      className="relative inline-block text-muted-foreground hover:text-primary transition-all hover:translate-x-1 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Support Links */}
            <motion.div variants={rise} className="space-y-5">
              <Heading>Support</Heading>
              <ul className="space-y-3">
                {footerLinks.support.map((link) => (
                  <motion.li key={link.label} variants={slide}>
                    <Link
                      to={link.href}
                      className="relative inline-block text-muted-foreground hover:text-primary transition-all hover:translate-x-1 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Legal Links */}
            <motion.div variants={rise} className="space-y-5">
              <Heading>Legal</Heading>
              <ul className="space-y-3">
                {footerLinks.legal.map((link) => (
                  <motion.li key={link.label} variants={slide}>
                    <Link
                      to={link.href}
                      className="relative inline-block text-muted-foreground hover:text-primary transition-all hover:translate-x-1 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Newsletter Column */}
          <motion.div variants={rise} className="lg:col-span-3 space-y-6">
            <Heading>Stay Updated</Heading>
            <p className="text-sm text-muted-foreground">
              Subscribe to get the latest news and updates.
            </p>
            <div className="relative group">
              <input
                type="email"
                placeholder="Enter email"
                className="w-full bg-background border border-border rounded-lg py-3 px-4 outline-none focus:border-primary/50 transition-all pr-12"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-primary-foreground rounded-lg hover:scale-105 active:scale-95 transition-all">
                <motion.span
                  className="block"
                  animate={reduce ? undefined : { x: [0, 3, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                >
                  <ArrowRight size={18} />
                </motion.span>
              </button>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-4 pt-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ y: -6, rotate: 8, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer border border-primary/5"
                >
                  <Icon
                    size={18}
                    fill="currentColor"
                    className={
                      Icon === Linkedin || Icon === Twitter
                        ? ""
                        : "fill-current"
                    }
                  />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear}{" "}
            <span className="font-bold text-foreground">DW</span>. All rights
            reserved.
          </p>
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
            }
            animate={reduce ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            <ArrowUp size={18} />
          </motion.button>
          <div className="flex items-center gap-6">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
              alt="PayPal"
              className="h-4 grayscale opacity-50 hover:opacity-100 transition-opacity"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg"
              alt="Mastercard"
              className="h-4 grayscale opacity-50 hover:opacity-100 transition-opacity"
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg"
              alt="Visa"
              className="h-4 grayscale opacity-50 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
