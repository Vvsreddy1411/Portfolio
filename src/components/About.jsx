import { motion } from "framer-motion";
import { resumeData } from "../data/resumeData";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-6xl mx-auto px-6 py-24"
    >
      {/* Section Header */}
      <div className="mb-14 max-w-2xl">
        <h3 className="text-3xl font-semibold mb-4">
          About <span className="text-cyan-400">Me</span>
        </h3>
        <p className="text-gray-400 text-base leading-relaxed">
          {resumeData.about.intro}
        </p>
      </div>

      {/* Story Cards */}
      <div className="grid md:grid-cols-3 gap-8">
        {resumeData.about.cards.map((card, index) => (
          <motion.div
            key={card.title}
            whileHover={{ y: -6 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6 transition"
          >
            <span className="text-sm text-cyan-400 font-medium">
              {card.tag}
            </span>
            <h4 className="text-lg font-semibold mt-3 mb-3">
              {card.title}
            </h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              {card.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
