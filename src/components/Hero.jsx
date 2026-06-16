// // src/components/Hero.jsx

// import { portfolio } from "../data/portfolioData";

// const Hero = () => {
//   console.log("PORTFOLIO VALUE:", portfolio);

//   return (
//     <section className="min-h-screen flex items-center justify-center text-center px-4">
//       <div>
//         <h1 className="text-5xl md:text-6xl font-bold">
//           {portfolio?.name}
//         </h1>

//         <h2 className="text-2xl md:text-3xl mt-4 gradient-text">
//           {portfolio?.role}
//         </h2>

//         <p className="max-w-2xl mx-auto mt-6 text-gray-300">
//           {portfolio?.summary}
//         </p>

//         <div className="mt-8 flex gap-4 justify-center flex-wrap">
//           <a
//             href="/resume.pdf"
//             className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition"
//           >
//             Resume
//           </a>

//           <a
//             href={portfolio?.linkedin}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="border px-6 py-3 rounded-lg hover:bg-white/10 transition"
//           >
//             LinkedIn
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;

// src/components/Hero.jsx

import { portfolio } from "../data/portfolioData";

const Hero = () => {
  console.log("PORTFOLIO VALUE:", portfolio);

  return (
    <section className="min-h-screen flex items-center justify-center text-center px-4">
      <div>

        {/* Name */}
        <h1 className="text-5xl md:text-6xl font-bold">
          {portfolio?.name}
        </h1>

        {/* Role */}
        <h2 className="text-2xl md:text-3xl mt-4 gradient-text">
          {portfolio?.role}
        </h2>

        {/* Summary */}
        <p className="max-w-2xl mx-auto mt-6 text-gray-300">
          {portfolio?.summary}
        </p>

        {/* Buttons */}
        <div className="mt-8 flex gap-4 justify-center flex-wrap">

          {/* Resume PDF */}
          <a
            href="/SANGAMESH_B_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 hover:bg-blue-600 px-6 py-3 rounded-lg transition"
          >
            Resume
          </a>

          {/* LinkedIn */}
          <a
            href={portfolio?.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="border px-6 py-3 rounded-lg hover:bg-white/10 transition"
          >
            LinkedIn
          </a>

        </div>

      </div>
    </section>
  );
};

export default Hero;