import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { schedule } from "@/data/navigation";
import type { ContactFormData } from "@/types";

const initialForm: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function Contact() {
  const [form, setForm] = useState<ContactFormData>(initialForm);
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Partial<ContactFormData> = {};

    if (!form.name.trim()) newErrors.name = "Champ requis";
    if (!form.email.trim()) {
      newErrors.email = "Champ requis";
    } else if (!validateEmail(form.email)) {
      newErrors.email = "Format invalide";
    }
    if (!form.phone.trim()) newErrors.phone = "Champ requis";
    if (!form.message.trim()) newErrors.message = "Champ requis";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitted(true);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <section id="contact" className="py-24 sm:py-28 bg-primary-50">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <SectionBadge text="Amet" />
          <h2 className="font-heading text-3xl sm:text-4xl md:text-[44px] font-extrabold text-primary-900 leading-tight mb-4 tracking-tight">
            Lorem <span className="text-accent-500">ipsum</span>
          </h2>
          <p className="text-base sm:text-[17px] text-primary-400 max-w-[550px] mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-8"
          >
            {/* Info cards */}
            <div className="bg-white rounded-[16px] p-7 border border-primary-100 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-primary-900 mb-5">
                Lorem ipsum
              </h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[10px] bg-accent-500/10 flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-accent-500" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-primary-400 uppercase tracking-wide mb-0.5">
                      Lorem
                    </div>
                    <div className="text-[15px] font-medium text-primary-800">
                      +00 0 00 00 00 00
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[10px] bg-accent-500/10 flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-accent-500" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-primary-400 uppercase tracking-wide mb-0.5">
                      Ipsum
                    </div>
                    <div className="text-[15px] font-medium text-primary-800">
                      lorem@example.com
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-[10px] bg-accent-500/10 flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-accent-500" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-primary-400 uppercase tracking-wide mb-0.5">
                      Dolor
                    </div>
                    <div className="text-[15px] font-medium text-primary-800">
                      00 Lorem Ipsum
                      <br />
                      00000 Dolor Sit
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Horaires */}
            <div className="bg-white rounded-[16px] p-7 border border-primary-100 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-primary-900 mb-5 flex items-center gap-2">
                <Clock size={18} className="text-accent-500" />
                Sit amet
              </h3>
              <div className="space-y-3">
                {schedule.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 border-b border-primary-100 last:border-0"
                  >
                    <span className="text-sm font-medium text-primary-700">
                      {item.day}
                    </span>
                    <span
                      className={`text-sm font-semibold ${
                        item.hours === "Fermé"
                          ? "text-red-500"
                          : "text-accent-500"
                      }`}
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-[16px] p-8 sm:p-10 border border-primary-100 shadow-sm">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16"
                >
                  <CheckCircle
                    size={56}
                    className="text-green-500 mx-auto mb-5"
                  />
                  <h3 className="font-heading text-2xl font-bold text-primary-900 mb-3">
                    Lorem ipsum !
                  </h3>
                  <p className="text-primary-400 mb-8 max-w-sm mx-auto">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-accent-500 text-white px-8 py-3 rounded-full font-semibold hover:bg-accent-600 hover:shadow-glow transition-all cursor-pointer"
                  >
                    Lorem ipsum
                  </button>
                </motion.div>
              ) : (
                <>
                  <h3 className="font-heading text-xl font-bold text-primary-900 mb-6">
                    Lorem ipsum dolor
                  </h3>

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[13px] font-semibold text-primary-700 uppercase tracking-wide">
                          Lorem *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Lorem Ipsum"
                          className={`font-body text-[15px] px-4 py-3 border-2 rounded-[10px] bg-white text-primary-800 outline-none transition-colors ${
                            errors.name
                              ? "border-red-400 focus:border-red-500"
                              : "border-primary-200 focus:border-accent-500"
                          } focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]`}
                        />
                        {errors.name && (
                          <span className="text-xs text-red-500 font-medium">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[13px] font-semibold text-primary-700 uppercase tracking-wide">
                          Ipsum *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="lorem@example.com"
                          className={`font-body text-[15px] px-4 py-3 border-2 rounded-[10px] bg-white text-primary-800 outline-none transition-colors ${
                            errors.email
                              ? "border-red-400 focus:border-red-500"
                              : "border-primary-200 focus:border-accent-500"
                          } focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]`}
                        />
                        {errors.email && (
                          <span className="text-xs text-red-500 font-medium">
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col gap-1.5 mb-5">
                      <label className="text-[13px] font-semibold text-primary-700 uppercase tracking-wide">
                        Dolor *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+00 0 00 00 00 00"
                        className={`font-body text-[15px] px-4 py-3 border-2 rounded-[10px] bg-white text-primary-800 outline-none transition-colors ${
                          errors.phone
                            ? "border-red-400 focus:border-red-500"
                            : "border-primary-200 focus:border-accent-500"
                        } focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]`}
                      />
                      {errors.phone && (
                        <span className="text-xs text-red-500 font-medium">
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5 mb-7">
                      <label className="text-[13px] font-semibold text-primary-700 uppercase tracking-wide">
                        Sit *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Lorem ipsum dolor sit amet..."
                        rows={5}
                        className={`font-body text-[15px] px-4 py-3 border-2 rounded-[10px] bg-white text-primary-800 outline-none transition-colors resize-vertical min-h-[120px] ${
                          errors.message
                            ? "border-red-400 focus:border-red-500"
                            : "border-primary-200 focus:border-accent-500"
                        } focus:shadow-[0_0_0_3px_rgba(59,130,246,0.1)]`}
                      />
                      {errors.message && (
                        <span className="text-xs text-red-500 font-medium">
                          {errors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="w-full bg-accent-500 text-white text-base font-bold px-8 py-4 rounded-full hover:bg-accent-600 hover:shadow-glow transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Send size={18} />
                      Lorem ipsum
                    </button>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
