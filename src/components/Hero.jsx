import { useState } from "react";
import { motion } from "framer-motion";
import ResumeModal from "./ResumeModal";
import FloatingLines from "./FloatingLines";
import { resumeData } from "../data/resumeData";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative min-h-screen bg-black overflow-hidden">
      
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <FloatingLines
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={[6, 8, 6]}
          lineDistance={[5, 4, 6]}
          linesGradient={["#00f0ff", "#8b5cf6", "#ec4899"]}
          animationSpeed={1}
          bendStrength={-0.6}
          parallax
          mixBlendMode="screen"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55 z-[1]" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 min-h-screen flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          {/* Title */}
          <p className="text-sm tracking-wide uppercase text-cyan-400 mb-4">
            {resumeData.title}
          </p>

          {/* Name */}
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight text-white">
            {resumeData.name}
          </h1>

          {/* Summary */}
          <p className="mt-6 text-base md:text-lg text-gray-400 leading-relaxed">
            {resumeData.summary}
          </p>

          {/* Tech Stack */}
         <div className="mt-6 flex flex-wrap gap-3">
  {resumeData.techStack.map((tech, index) => (
    <motion.span
      key={tech}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 * index }}
      className="px-4 py-1.5 text-xs md:text-sm rounded-full
                 border border-gray-700 text-gray-300
                 hover:border-cyan-400 hover:text-cyan-400
                 transition"
    >
      {tech}
    </motion.span>
  ))}
</div>


          {/* Actions */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#cases"
              className="px-6 py-3 text-sm font-medium bg-cyan-500 text-black rounded-md hover:bg-cyan-400 transition"
            >
              View Case Studies
            </a>

            <button
              onClick={() => setOpen(true)}
              className="px-6 py-3 text-sm font-medium border border-gray-600 text-white rounded-md hover:border-cyan-400 transition"
            >
              View Resume
            </button>
          </div>
        </motion.div>
      </div>

      <ResumeModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}
