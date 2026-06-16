import { motion } from "framer-motion";

const projects = [
  {
    title: "AI-Powered Civic Grievance Assistant",
    tech: "FastAPI, React, NLP, STT, TTS",
    desc: "Voice-enabled grievance management system supporting 25+ complaint categories.",
  },
  {
    title: "Cold Email Generator",
    tech: "Llama 3.1, LangChain, ChromaDB, Streamlit",
    desc: "Automated personalized cold-email generation platform.",
  },
  {
    title: "News Research Tool",
    tech: "OpenAI, LangChain, Streamlit",
    desc: "Semantic search and news summarization tool for analysts.",
  },
  {
    title: "Nephropathy Prediction",
    tech: "ANN, CNN, TensorFlow",
    desc: "Deep Learning model achieving high prediction accuracy.",
  },
  {
    title: "Eye Tracking System",
    tech: "Python, OpenCV",
    desc: "Real-time blink detection and eye movement tracking.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">

      <h2 className="text-4xl font-bold mb-12">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {projects?.map((project, index) => (
          <motion.div
            key={project.title || index}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 rounded-xl p-6"
          >
            <h3 className="text-xl font-bold">
              {project.title}
            </h3>

            <p className="text-blue-400 mt-2">
              {project.tech}
            </p>

            <p className="text-gray-300 mt-4">
              {project.desc}
            </p>
          </motion.div>
        ))}

      </div>

    </section>
  );
}