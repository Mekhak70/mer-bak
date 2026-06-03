"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, Users, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Dictionary } from "@/i18n/get-dictionary";

interface ReservationPageContentProps {
  dict: Dictionary;
}

export function ReservationPageContent({ dict }: ReservationPageContentProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    guests: "",
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <main className="min-h-screen bg-brand-black pt-24">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-brand-gold uppercase tracking-widest text-sm font-medium">
            {dict.reservation.sectionTitle}
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-brand-cream mt-4 mb-6">
            {dict.reservation.title}
          </h1>
          <p className="text-brand-cream/60 max-w-2xl mx-auto">
            {dict.reservation.subtitle}
          </p>
        </motion.div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="p-8 md:p-12 rounded-3xl bg-muted/30 border border-border/50"
              >
                <div className="space-y-6">
                  {/* Name */}
                  <div>
                    <label className="block text-brand-cream/80 text-sm font-medium mb-2">
                      {dict.reservation.name}
                    </label>
                    <Input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={dict.reservation.namePlaceholder}
                      required
                      className="bg-brand-black/50 border-border text-brand-cream placeholder:text-brand-cream/40 h-12 rounded-xl focus:border-brand-gold focus:ring-brand-gold"
                    />
                  </div>

                  {/* Phone & Email */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-brand-cream/80 text-sm font-medium mb-2">
                        {dict.reservation.phone}
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={dict.reservation.phonePlaceholder}
                        required
                        className="bg-brand-black/50 border-border text-brand-cream placeholder:text-brand-cream/40 h-12 rounded-xl focus:border-brand-gold focus:ring-brand-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-brand-cream/80 text-sm font-medium mb-2">
                        {dict.reservation.email}
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder={dict.reservation.emailPlaceholder}
                        required
                        className="bg-brand-black/50 border-border text-brand-cream placeholder:text-brand-cream/40 h-12 rounded-xl focus:border-brand-gold focus:ring-brand-gold"
                      />
                    </div>
                  </div>

                  {/* Date, Time, Guests */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-brand-cream/80 text-sm font-medium mb-2">
                        <Calendar className="w-4 h-4 inline mr-2" />
                        {dict.reservation.date}
                      </label>
                      <Input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="bg-brand-black/50 border-border text-brand-cream h-12 rounded-xl focus:border-brand-gold focus:ring-brand-gold"
                      />
                    </div>
                    <div>
                      <label className="block text-brand-cream/80 text-sm font-medium mb-2">
                        <Clock className="w-4 h-4 inline mr-2" />
                        {dict.reservation.time}
                      </label>
                      <select
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                        className="w-full bg-brand-black/50 border border-border text-brand-cream h-12 rounded-xl px-4 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                      >
                        <option value="">{dict.reservation.timePlaceholder}</option>
                        <option value="12:00">12:00</option>
                        <option value="13:00">13:00</option>
                        <option value="14:00">14:00</option>
                        <option value="15:00">15:00</option>
                        <option value="16:00">16:00</option>
                        <option value="17:00">17:00</option>
                        <option value="18:00">18:00</option>
                        <option value="19:00">19:00</option>
                        <option value="20:00">20:00</option>
                        <option value="21:00">21:00</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-brand-cream/80 text-sm font-medium mb-2">
                        <Users className="w-4 h-4 inline mr-2" />
                        {dict.reservation.guests}
                      </label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        required
                        className="w-full bg-brand-black/50 border border-border text-brand-cream h-12 rounded-xl px-4 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold"
                      >
                        <option value="">{dict.reservation.guestsPlaceholder}</option>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num}>{num}</option>
                        ))}
                        <option value="10+">10+</option>
                      </select>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-brand-cream/80 text-sm font-medium mb-2">
                      {dict.reservation.notes}
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder={dict.reservation.notesPlaceholder}
                      rows={4}
                      className="w-full bg-brand-black/50 border border-border text-brand-cream placeholder:text-brand-cream/40 rounded-xl p-4 focus:border-brand-gold focus:outline-none focus:ring-1 focus:ring-brand-gold resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-brand-red hover:bg-brand-red/90 text-brand-cream h-14 rounded-xl text-lg font-semibold"
                  >
                    {dict.reservation.submit}
                  </Button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-12 rounded-3xl bg-muted/30 border border-brand-gold/30 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                  className="inline-flex p-6 rounded-full bg-brand-green/20 text-brand-green mb-6"
                >
                  <CheckCircle className="w-16 h-16" />
                </motion.div>
                <h2 className="text-3xl font-serif font-bold text-brand-cream mb-4">
                  {dict.reservation.success}
                </h2>
                <p className="text-brand-cream/70 text-lg">
                  {dict.reservation.successMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
