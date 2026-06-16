import { motion } from "framer-motion";

const experiences = [
  {
    company: "Fluentgrid",
    role: "Junior AI Engineer",
    duration: "May 2025 - Present",
    points: [
      "Built AI-powered Civic Grievance Assistant using FastAPI, React, NLP, STT, and TTS",
      "Developed Cold Email Generator using Llama 3.1, LangChain, and ChromaDB",
      "Created News Research Tool for equity analysts using OpenAI and LangChain",
    ],
  },
  {
    company: "Apotex Research",
    role: "Data Analyst Intern",
    duration: "Aug 2024 - Jan 2025",
    points: [
      "Performed data cleaning and preprocessing",
      "Created dashboards and business visualizations",
      "Conducted EDA and SQL-based analysis",
    ],
  },
  {
    company: "Varcons Technologies",
    role: "ML Research Intern",
    duration: "Aug 2023 - Sep 2023",
    points: [
      "Developed ChatGPT Clone",
      "Worked on Conversational AI",
      "Explored LLM fundamentals",
    ],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="max-w-7xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-12">
        Experience
      </h2>

      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-slate-800 p-6 rounded-xl shadow-lg"
          >
            <h3 className="text-2xl font-semibold">
              {exp.role}
            </h3>

            <p className="text-blue-400">
              {exp.company}
            </p>

            <p className="text-gray-400 mb-4">
              {exp.duration}
            </p>

            <ul className="list-disc pl-6 space-y-2">
              {exp.points.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Experience;