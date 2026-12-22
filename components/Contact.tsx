"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Mail, Send, MapPin, Phone, CheckCircle, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/xnpajgga", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 px-6" >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Me <span className="text-gradient">contacter</span>
          </h2>
          <p className="text-muted">Disponible pour des opportunités freelance, stage ou CDI.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center">
                <Mail size={18} className="text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted">Email</div>
                <a href="mailto:abdoulaziz.ka877@gmail.com" className="text-foreground hover:text-accent transition-colors">
                  abdoulaziz.ka877@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center">
                <Phone size={18} className="text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted">Téléphone</div>
                <span className="text-foreground">+221 77 051 97 19</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center">
                <MapPin size={18} className="text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted">Localisation</div>
                <span className="text-foreground">Médina Fall, Thiès, Sénégal</span>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <a href="https://github.com/Azizka877/" target="_blank" rel="noopener noreferrer" className="w-11 h-11 bg-card border border-border rounded-lg flex items-center justify-center hover:border-accent hover:text-accent transition-all">
                <FaGithub size={18} />
              </a>
              <a href="https://www.linkedin.com/in/abdoul-aziz-ka-a5991129a/" className="w-11 h-11 bg-card border border-border rounded-lg flex items-center justify-center hover:border-accent hover:text-accent transition-all">
                <FaLinkedin size={18} />
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <div>
              <input
                type="text"
                name="name"
                placeholder="Votre nom"
                aria-label="Votre nom"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                placeholder="Votre email"
                aria-label="Votre email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors"
                required
              />
            </div>
            <div>
              <textarea
                name="message"
                placeholder="Votre message"
                aria-label="Votre message"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full px-6 py-3 bg-accent hover:bg-accent-hover disabled:opacity-50 text-white rounded-lg font-medium transition-all flex items-center justify-center gap-2"
            >
              {status === "sending" ? "Envoi en cours..." : "Envoyer"}
              <Send size={16} />
            </button>

            {status === "success" && (
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <CheckCircle size={16} /> Message envoyé avec succès !
              </div>
            )}
            {status === "error" && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle size={16} /> Une erreur est survenue. Réessayez.
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}