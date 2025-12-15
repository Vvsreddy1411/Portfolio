import { motion } from "framer-motion";

export default function ResumeModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
      
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-4xl h-[90vh] bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
          <h3 className="text-base font-medium tracking-wide">
            Resume
          </h3>

          <div className="flex items-center gap-4">
            <a
              href="/resume.pdf"
              download
              className="text-sm text-gray-400 hover:text-cyan-400 transition"
            >
              Download PDF
            </a>

            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white text-lg"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Resume Viewer */}
        <div className="h-full bg-gray-950">
          <iframe
            src="/resume.pdf"
            title="Resume"
            className="w-full h-full"
          />
        </div>
      </motion.div>
    </div>
  );
}
