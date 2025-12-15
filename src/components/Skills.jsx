import { motion } from "framer-motion";
import { skillsData } from "../data/skillsData";

export default function Skills() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-16 bg-gray-950"
    >
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <h3 className="text-3xl md:text-4xl font-semibold mb-3">
            Technical <span className="text-cyan-400">Skills</span>
          </h3>
          <p className="text-gray-400 leading-relaxed">
            Technologies and tools I use to build scalable, production-ready
            applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillsData.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative rounded-3xl border border-gray-800
                         bg-gradient-to-br from-gray-900/80 to-gray-900/40
                         p-6 transition hover:border-cyan-400/50"
            >
              {/* Subtle Glow */}
              <div className="absolute inset-0 rounded-3xl bg-cyan-500/10 opacity-0 hover:opacity-100 blur-xl transition" />

              <div className="relative z-10">
                {/* Title */}
                <h4 className="text-lg font-semibold mb-2">
                  {group.title}
                </h4>

                {/* Description */}
                <p className="text-sm text-gray-400 mb-5 leading-relaxed">
                  {group.description}
                </p>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium
                                 rounded-full border border-gray-700
                                 text-gray-300
                                 hover:text-cyan-400 hover:border-cyan-400/60
                                 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
