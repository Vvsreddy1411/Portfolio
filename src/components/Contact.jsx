import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Contact() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-16 bg-gray-950"
    >
      <div className="max-w-5xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <h3 className="text-3xl md:text-4xl font-semibold mb-3">
            Let’s <span className="text-cyan-400">Connect</span>
          </h3>
          <p className="text-gray-400 leading-relaxed">
            Open to software development roles, freelance opportunities,
            and meaningful collaborations.
          </p>
        </div>

        {/* Contact Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="relative rounded-3xl p-8
                     border border-gray-800
                     bg-gradient-to-br from-gray-900/80 to-gray-900/40"
        >
          {/* Glow */}
          <div className="absolute inset-0 rounded-3xl bg-cyan-500/10 opacity-30 blur-xl" />

          <div className="relative z-10 grid md:grid-cols-2 gap-8">

            {/* Left: Info */}
            <div>
              <h4 className="text-xl font-semibold mb-4">
                Contact Information
              </h4>

              <ul className="space-y-4 text-gray-300 text-sm">
                <li>
                  <span className="text-gray-500 block">Name</span>
                  Vennapusa Venkata Sreenivasa Reddy
                </li>

                <li>
                  <span className="text-gray-500 block">Email</span>
                  <a
                    href="mailto:vvsreenivasareddy12@gmail.com"
                    className="hover:text-cyan-400 transition"
                  >
                    vvsreenivasareddy12@gmail.com
                  </a>
                </li>

                <li>
                  <span className="text-gray-500 block">Phone</span>
                  <a
                    href="tel:+919492501080"
                    className="hover:text-cyan-400 transition"
                  >
                    +91 94925 01080
                  </a>
                </li>

                <li>
                  <span className="text-gray-500 block">Location</span>
                  Bengaluru, Karnataka, India
                </li>
              </ul>
            </div>

            {/* Right: Actions */}
            <div className="flex flex-col justify-between">
              <div>
                <h4 className="text-xl font-semibold mb-4">
                  Find me online
                </h4>

                {/* 🔥 Social Icons Row */}
<div className="flex items-center gap-4">
  
  {/* GitHub */}
  <motion.a
    whileHover={{ y: -4, scale: 1.05 }}
    href="https://github.com/Vvsreddy1411"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub Profile"
    className="group p-4 rounded-full
               border border-gray-700 bg-gray-900
               hover:border-cyan-400 transition"
  >
    <Github className="w-5 h-5 text-gray-300 group-hover:text-cyan-400 transition" />
  </motion.a>

  {/* LinkedIn */}
  <motion.a
    whileHover={{ y: -4, scale: 1.05 }}
    href="https://www.linkedin.com/in/v-venkata-sreenivasa-reddy-5723a3267/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="LinkedIn Profile"
    className="group p-4 rounded-full
               border border-gray-700 bg-gray-900
               hover:border-cyan-400 transition"
  >
    <Linkedin className="w-5 h-5 text-gray-300 group-hover:text-cyan-400 transition" />
  </motion.a>

  {/* Email */}
  <motion.a
    whileHover={{ y: -4, scale: 1.05 }}
    href="mailto:vvsreenivasareddy12@gmail.com"
    aria-label="Send Email"
    className="group p-4 rounded-full
               border border-gray-700 bg-gray-900
               hover:border-cyan-400 transition"
  >
    <Mail className="w-5 h-5 text-gray-300 group-hover:text-cyan-400 transition" />
  </motion.a>

</div>

              </div>

              <p className="text-xs text-gray-500 mt-6">
                Actively seeking Software Development Engineer & Full-Stack roles
              </p>
            </div>

          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
