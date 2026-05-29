"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "outline" | "gold";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
  icon?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-dark shadow-lg shadow-primary/30",
  secondary:
    "bg-white/10 text-white border border-white/30 hover:bg-white/20 backdrop-blur-sm",
  outline:
    "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white",
  gold: "bg-accent-gold text-white hover:bg-[#b88914] shadow-lg shadow-accent-gold/30",
};

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
  icon = false,
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 px-6 py-3 md:px-8 md:py-4 rounded-lg font-semibold text-sm md:text-base transition-all duration-300 ${variants[variant]} ${className}`;

  const content = (
    <>
      {children}
      {(icon || external) && <ExternalLink className="w-4 h-4" aria-hidden />}
    </>
  );

  if (external) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }}>
      <Link href={href} className={classes}>
        {content}
      </Link>
    </motion.div>
  );
}
