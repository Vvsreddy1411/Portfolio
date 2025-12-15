import { useState } from "react";
import { motion } from "framer-motion";
import projects from "../data/projects";
import ProjectModal from "./ProjectModal";

export default function CaseStudies() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="cases"
      className="max-w-6xl mx-auto px-6 py-14"
    >
      {/* Section Header */}
      <div className="mb-10 max-w-2xl text-center mx-auto">
        <h3 className="text-3xl md:text-4xl font-semibold mb-3">
          Projects <span className="text-cyan-400">Completed</span>
        </h3>
        <p className="text-gray-400 text-base leading-relaxed">
          Real-world projects where I designed, built, and shipped full-stack
          solutions.
        </p>
      </div>

      {/* Case Cards */}
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            onClick={() => setSelected(p)}
            className="group relative cursor-pointer rounded-3xl
                       border border-gray-800 bg-gradient-to-br
                       from-gray-900/90 to-gray-900/40
                       p-6 transition-all duration-300
                       hover:border-cyan-400/60"
          >
            {/* Hover Glow */}
            <div className="absolute inset-0 rounded-3xl bg-cyan-500/10 opacity-0 group-hover:opacity-100 blur-xl transition" />

            {/* Content */}
            <div className="relative z-10">
              {/* Title */}
              <h4 className="text-xl font-semibold mb-3 group-hover:text-cyan-400 transition">
                {p.title}
              </h4>

              {/* Problem */}
              <p className="text-gray-400 text-sm leading-relaxed mb-5 line-clamp-3">
                {p.problem}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tech.slice(0, 5).map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs rounded-full
                               border border-gray-700 text-gray-300
                               group-hover:border-cyan-400/40
                               group-hover:text-cyan-300 transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  View detailed case study
                </span>

                <motion.span
                  whileHover={{ x: 6 }}
                  className="text-sm font-medium text-cyan-400"
                >
                  Explore →
                </motion.span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <ProjectModal
        project={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
