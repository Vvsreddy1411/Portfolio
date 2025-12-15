import { motion } from "framer-motion";

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        className="relative bg-gray-900 w-full max-w-xl rounded-2xl border border-gray-800 shadow-xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-gray-800">
          <h2 className="text-lg md:text-xl font-semibold text-white">{project.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white text-lg transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4 max-h-[55vh] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800 text-sm text-gray-300">
          {/* Problem */}
          {project.problem && (
            <div>
              <h4 className="text-cyan-400 font-semibold mb-1">Problem</h4>
              <p>{project.problem}</p>
            </div>
          )}

          {/* Solution */}
          {project.solution && (
            <div>
              <h4 className="text-cyan-400 font-semibold mb-1">Solution</h4>
              <p>{project.solution}</p>
            </div>
          )}

          {/* Challenges */}
          {project.challenges && (
            <div>
              <h4 className="text-cyan-400 font-semibold mb-1">Challenges</h4>
              <p>{project.challenges}</p>
            </div>
          )}

          {/* Features */}
          {project.features?.length > 0 && (
            <div>
              <h4 className="text-cyan-400 font-semibold mb-2">Key Features</h4>
              <ul className="grid sm:grid-cols-2 gap-2">
                {project.features.map((f, i) => (
                  <li
                    key={i}
                    className="bg-gray-800 px-2 py-1 rounded-lg hover:bg-cyan-900 transition-colors"
                  >
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          {project.tech?.length > 0 && (
            <div>
              <h4 className="text-cyan-400 font-semibold mb-2">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs px-2 py-1 rounded-full bg-gray-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap justify-end gap-3 px-5 py-3 border-t border-gray-800">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 text-sm border border-gray-700 rounded-lg hover:border-cyan-400 transition-all"
            >
              GitHub
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 text-sm bg-cyan-500 text-black rounded-lg hover:bg-cyan-400 transition-all"
            >
              Live Demo
            </a>
          )}
        </div>
      </motion.div>
    </div>
  );
}
