"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight, Send } from "lucide-react";
import { useLanguage } from "../providers/LanguageProvider";

const CONTACT_EMAIL = "pedropereira.pp264@gmail.com";

const contacts = [
  {
    id: "github",
    icon: Github,
    label: "GitHub",
    value: "@PedroFnseca",
    href: "https://github.com/PedroFnseca",
  },
  {
    id: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    value: "pedrofnseca",
    href: "https://www.linkedin.com/in/pedrofnseca",
  },
  {
    id: "email",
    icon: Mail,
    label: "Email",
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
  },
];

export default function Contact() {
  const { t, dictionary } = useLanguage();
  const form = dictionary.contact.form;
  const serviceOptions = dictionary.services.items.map(
    (service) => service.title
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(serviceOptions[0] ?? "");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = `${form.subjectPrefix} — ${projectType} — ${name}`;
    const body = [
      `Nome: ${name}`,
      `E-mail: ${email}`,
      `Tipo de projeto: ${projectType}`,
      "",
      message,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const inputClassName =
    "w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

  return (
    <section
      id="contact"
      className="bg-background py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mx-auto max-w-xl text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
            {t("contact.eyebrow")}
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {t("contact.title")}
          </h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            {t("contact.subtitle")}
          </p>
        </motion.div>

        {/* Briefing form (opens the visitor's email app — no backend, no data stored) */}
        <motion.form
          onSubmit={handleSubmit}
          className="mx-auto max-w-2xl mb-16 rounded-2xl border border-border bg-card p-6 sm:p-8"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-xl font-bold text-foreground mb-6">
            {form.title}
          </h3>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                {form.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={form.namePlaceholder}
                className={inputClassName}
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                {form.emailLabel}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={form.emailPlaceholder}
                className={inputClassName}
              />
            </div>
          </div>
          <div className="mt-5">
            <label
              htmlFor="contact-project-type"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              {form.projectTypeLabel}
            </label>
            <select
              id="contact-project-type"
              value={projectType}
              onChange={(event) => setProjectType(event.target.value)}
              className={inputClassName}
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
              <option value={form.otherOption}>{form.otherOption}</option>
            </select>
          </div>
          <div className="mt-5">
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm font-medium text-foreground"
            >
              {form.messageLabel}
            </label>
            <textarea
              id="contact-message"
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={form.messagePlaceholder}
              className={inputClassName}
            />
          </div>
          <button
            type="submit"
            className="apple-button mt-6 inline-flex items-center gap-2"
          >
            <Send className="h-4 w-4" />
            {form.submit}
          </button>
          <p className="mt-4 text-xs leading-5 text-muted-foreground">
            {form.note}
          </p>
        </motion.form>

        {/* Contact cards */}
        <div className="mx-auto max-w-2xl divide-y divide-border">
          {contacts.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.id}
                href={item.href}
                target={item.id !== "email" ? "_blank" : undefined}
                rel="noopener noreferrer"
                id={`contact-${item.id}`}
                className="group flex items-center justify-between py-6 text-foreground transition-colors hover:text-foreground"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="flex items-center gap-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground transition-colors group-hover:border-foreground group-hover:text-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {item.value}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
