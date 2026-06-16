import { FaLinkedin, FaGithub } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center px-6 py-20"
    >
      <div className="max-w-2xl w-full">

        {/* Heading */}
        <h2 className="text-4xl font-bold mb-8 text-left">
          Contact
        </h2>

        {/* Contact Details */}
        <div className="space-y-6 text-left">

          {/* Email */}
          <div>
            <p className="text-lg">
              <strong>Email:</strong>{" "}
              sangameshbalakundi98@gmail.com
            </p>
          </div>

          {/* Phone */}
          <div>
            <p className="text-lg">
              <strong>Phone:</strong>{" "}
              +91 8495802619
            </p>
          </div>

          {/* LinkedIn */}
          <div className="flex items-center gap-3 text-lg">
            <FaLinkedin className="text-blue-400" />
            <a
              href="https://www.linkedin.com/in/sangamesh-balakundi-b4a2ba21b/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              LinkedIn Profile
            </a>
          </div>

          {/* GitHub */}
          <div className="flex items-center gap-3 text-lg">
            <FaGithub className="text-gray-300" />
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              GitHub Profile
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;