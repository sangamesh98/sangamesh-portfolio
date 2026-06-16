import { portfolio } from "../data/portfolioData";

const Skills = () => {
  return (
    <section className="section">

      <h2 className="text-4xl font-bold mb-10">
        Skills
      </h2>

      <div className="flex flex-wrap gap-4">

        {portfolio?.skills?.map((skill) => (
          <span
            key={skill}
            className="bg-slate-800 px-4 py-2 rounded-full"
          >
            {skill}
          </span>
        ))}

      </div>

    </section>
  );
};

export default Skills;