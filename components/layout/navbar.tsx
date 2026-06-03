"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { locales, localeNames, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface NavbarProps {
  dict: Dictionary;
  locale: Locale;
}

const navItems = [
  { key: "home", href: "" },
  { key: "menu", href: "/menu" },
  { key: "gallery", href: "/gallery" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
];

export function Navbar({ dict, locale }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-brand-black/95 backdrop-blur-md shadow-lg" 
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href={`/${locale}`} className="relative z-10">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-mer-bak-dvqniX6jSMI48EGMKGZ1iRVY1GeXx8.png"
                alt="Mer Bak"
                width={120}
                height={48}
                className="h-12 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  className="text-brand-cream/80 hover:text-brand-gold transition-colors font-medium"
                >
                  {dict.nav[item.key as keyof typeof dict.nav]}
                </Link>
              ))}
            </div>

            {/* Right Side */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Language Switcher */}
              <div className="relative">
                <button
                  onClick={() => setIsLangOpen(!isLangOpen)}
                  className="flex items-center gap-2 text-brand-cream/80 hover:text-brand-gold transition-colors px-3 py-2 rounded-lg hover:bg-white/5"
                >
                  <Globe className="w-4 h-4" />
                  <span className="text-sm font-medium">{localeNames[locale]}</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isLangOpen ? "rotate-180" : ""}`} />
                </button>

                <AnimatePresence>
                  {isLangOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 py-2 bg-brand-black/95 backdrop-blur-md border border-border rounded-xl shadow-xl min-w-[140px]"
                    >
                      {locales.map((loc) => (
                        <Link
                          key={loc}
                          href={`/${loc}`}
                          onClick={() => setIsLangOpen(false)}
                          className={`block px-4 py-2 text-sm transition-colors ${
                            loc === locale 
                              ? "text-brand-gold bg-brand-gold/10" 
                              : "text-brand-cream/80 hover:text-brand-gold hover:bg-white/5"
                          }`}
                        >
                          {localeNames[loc]}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Reserve Button */}
              <Button
                asChild
                className="bg-brand-red hover:bg-brand-red/90 text-brand-cream rounded-full px-6"
              >
                <Link href={`/${locale}/reservation`}>
                  {dict.nav.reserveTable}
                </Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-brand-cream"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-brand-black lg:hidden"
          >
            <div className="flex flex-col h-full pt-24 px-6 pb-8">
              {/* Nav Links */}
              <div className="flex-1 flex flex-col gap-6">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={`/${locale}${item.href}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-2xl font-serif text-brand-cream hover:text-brand-gold transition-colors"
                    >
                      {dict.nav[item.key as keyof typeof dict.nav]}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Language Selector */}
              <div className="py-6 border-t border-border">
                <p className="text-brand-cream/60 text-sm mb-3">Language</p>
                <div className="flex flex-wrap gap-2">
                  {locales.map((loc) => (
                    <Link
                      key={loc}
                      href={`/${loc}`}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        loc === locale 
                          ? "bg-brand-gold text-brand-black" 
                          : "bg-white/5 text-brand-cream hover:bg-white/10"
                      }`}
                    >
                      {localeNames[loc]}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Reserve Button */}
              <Button
                asChild
                size="lg"
                className="bg-brand-red hover:bg-brand-red/90 text-brand-cream rounded-full"
              >
                <Link 
                  href={`/${locale}/reservation`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {dict.nav.reserveTable}
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
