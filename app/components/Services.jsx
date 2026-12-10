"use client";

import { motion } from "framer-motion";
import { Globe, Server, Workflow, Cpu, ArrowRight } from "lucide-react";
import { useLanguage } from "../providers/LanguageProvider";

const ICON_MAP = {
  Globe,
  Server,
  Workflow,
  Cpu,
};

export default function Services() {
  const { dictionary } = useLanguage();
  const services = dictionary.services.items.map((service) => {
    const Icon = service.icon ? ICON_MAP[service.icon] ?? Globe : Globe;
    return {
      ...service,
      Icon,
    };
  });

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-black mb-4 text-center text-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {dictionary.services.title}
        </motion.h2>
        <motion.p
          className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {dictionary.services.subtitle}
        </motion.p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-card p-6 rounded-lg hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <service.Icon
                className={`w-12 h-12 mb-4 ${
                  service.colorClass ?? "text-primary"
                }`}
              />
              <h3 className="text-xl font-bold mb-2 text-foreground">
                {service.title}
              </h3>
              <p className="text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="apple-button inline-flex items-center gap-2"
          >
            {dictionary.services.cta}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
