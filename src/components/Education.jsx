export default function Education() {
  return (
    <section id="education" className="section">
      <h2 className="text-4xl font-bold mb-10">Education</h2>

      <div className="space-y-6">

        <div className="bg-slate-800 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">
            B.E Artificial Intelligence & Machine Learning
          </h3>

          <p>Srinivas Institute of Technology</p>

          <p className="text-blue-400">CGPA: 8.03</p>

          <p>2020 - 2024</p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">PU Science</h3>
          <p className="text-blue-400">91%</p>
          <p>Pre-University College</p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h3 className="text-xl font-semibold">SSLC</h3>
          <p className="text-blue-400">91%</p>
          <p>School Education</p>
        </div>

      </div>
    </section>
  );
}