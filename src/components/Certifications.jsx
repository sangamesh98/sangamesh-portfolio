const certifications = [
  "AWS Academy Machine Learning Foundation",
  "Introduction and Basics of Python - Infosys Springboard",
  "Data Science Course - INeuron",
];

function Certifications() {
  return (
    <section
      id="certifications"
      className="max-w-7xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold mb-10">
        Certifications
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="bg-slate-800 p-6 rounded-xl shadow-lg hover:scale-105 transition duration-300"
          >
            <p className="text-gray-200">{cert}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;