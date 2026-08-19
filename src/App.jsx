import { useState } from "react";
import { profile, project1, project2, project3 } from "./img";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import {
  SiJavascript,
  SiPostgresql,
  SiTailwindcss,
  SiPostman,
  SiVite,
  SiExpress,
} from "react-icons/si";

export default function Portfolio() {
  const [isOpen, setIsOpen] = useState(false);

  const projects = [
    {
      title: "Daud-Sensei",
      desc: "Interactive learning platform tailored for Japanese language students with smart tools.",
      link: "https://daud-sensei.vercel.app",
      image: project1,
      tag: "React & Vercel",
      bgColor: "bg-[#FFE600]",
    },
    {
      title: "videobelajar",
      desc: "Full-stack course marketplace dashboard with complete video learning management.",
      link: "https://videobelajarcrud.vercel.app/",
      image: project2,
      tag: "Full Stack",
      bgColor: "bg-[#00F0FF]",
    },
    {
      title: "Hambatan Listrik",
      desc: "Physics resistor & electrical resistance interactive calculator web app.",
      link: "https://mogumoon.github.io/HambatanListrik/index.html",
      image: project3,
      tag: "Vanilla JS & HTML",
      bgColor: "bg-[#FF66C4]",
    },
  ];

  const techStack = [
    { name: "HTML5", icon: FaHtml5, color: "bg-[#FF5722] text-white" },
    { name: "CSS3", icon: FaCss3Alt, color: "bg-[#38BDF8] text-black" },
    { name: "Tailwind", icon: SiTailwindcss, color: "bg-[#00F0FF] text-black" },
    { name: "JavaScript", icon: SiJavascript, color: "bg-[#FFE600] text-black" },
    { name: "React", icon: FaReact, color: "bg-[#61DAFB] text-black" },
    { name: "Node.js", icon: FaNodeJs, color: "bg-[#CCFF00] text-black" },
    { name: "Express.js", icon: SiExpress, color: "bg-[#A855F7] text-white" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "bg-[#336791] text-white" },
    { name: "Postman", icon: SiPostman, color: "bg-[#FF6B4A] text-white" },
    { name: "Vite", icon: SiVite, color: "bg-[#FF66C4] text-black" },
  ];

  return (
    <div className="bg-[#FFFDF5] text-black min-h-screen font-sans selection:bg-[#FFE600] selection:text-black">
      {/* Neo Brutalism Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-[#FFE600] z-50 border-b-4 border-black shadow-[0px_4px_0px_0px_#000]">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3.5">
          {/* Brand Logo Badge */}
          <a
            href="#home"
            className="flex items-center gap-2 bg-black text-white px-4 py-1.5 rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_#FF5722] hover:rotate-[-2deg] transition-transform font-extrabold text-xl tracking-tight"
          >
            <span>Drajat Wibowo</span>
            <span className="bg-[#00F0FF] text-black text-xs px-2 py-0.5 rounded-md border-2 border-black uppercase font-black">
              DEV
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-8 font-extrabold text-base">
            <li>
              <a
                href="#home"
                className="px-3 py-1.5 rounded-lg border-2 border-transparent hover:border-black hover:bg-white hover:shadow-[3px_3px_0px_0px_#000] transition-all"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="px-3 py-1.5 rounded-lg border-2 border-transparent hover:border-black hover:bg-white hover:shadow-[3px_3px_0px_0px_#000] transition-all"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="px-3 py-1.5 rounded-lg border-2 border-transparent hover:border-black hover:bg-white hover:shadow-[3px_3px_0px_0px_#000] transition-all"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="bg-[#FF5722] hover:bg-[#FF7A00] text-white px-6 py-2.5 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_0px_#000] transition-all font-black text-sm uppercase tracking-wider"
              >
                Let's talk! 🚀
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden bg-white text-black p-2.5 rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6 stroke-[3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6 stroke-[3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="md:hidden bg-[#FFE600] border-t-4 border-black p-6 space-y-4 shadow-[0px_6px_0px_0px_#000]">
            <a
              href="#home"
              onClick={() => setIsOpen(false)}
              className="block bg-white text-black font-extrabold p-3 rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_#000] text-center"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={() => setIsOpen(false)}
              className="block bg-white text-black font-extrabold p-3 rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_#000] text-center"
            >
              About
            </a>
            <a
              href="#projects"
              onClick={() => setIsOpen(false)}
              className="block bg-white text-black font-extrabold p-3 rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_#000] text-center"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block bg-[#FF5722] text-white font-black p-3.5 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] text-center uppercase tracking-wider"
            >
              Let's talk! 🚀
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen pt-28 pb-20 px-6 flex flex-col justify-center items-center text-center relative overflow-hidden bg-[#FFFDF5]"
      >
        {/* Geometric Background Decorative Stickers */}
        <div className="absolute top-36 left-8 md:left-24 bg-[#FF66C4] border-3 border-black shadow-[4px_4px_0px_0px_#000] p-3 rounded-2xl rotate-[-8deg] hidden sm:block">
          <span className="font-black text-xs uppercase tracking-wider">⚡ Full Stack</span>
        </div>
        <div className="absolute bottom-24 right-8 md:right-24 bg-[#CCFF00] border-3 border-black shadow-[4px_4px_0px_0px_#000] p-3 rounded-2xl rotate-[6deg] hidden sm:block">
          <span className="font-black text-xs uppercase tracking-wider">💻 React & Node</span>
        </div>

        <div className="max-w-4xl relative z-10">
          {/* Role Badge */}
          <div className="inline-block bg-[#00F0FF] text-black font-black text-xs sm:text-sm md:text-base tracking-wider uppercase px-5 py-2 rounded-full border-3 border-black shadow-[4px_4px_0px_0px_#000] mb-8 rotate-[-2deg] hover:rotate-0 transition-transform">
            🚀 FULL STACK DEVELOPER
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black leading-tight mb-8 tracking-tight">
            Hi, I'm{" "}
            <span className="inline-block bg-[#FFE600] text-black px-4 py-1.5 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_#000] rotate-[1deg] hover:rotate-[-1deg] transition-transform">
              Drajat Wibowo
            </span>
          </h1>

          {/* Bio Box */}
          <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl p-6 sm:p-8 mb-10 max-w-3xl mx-auto text-left relative">
            <div className="absolute -top-4 -right-3 bg-[#FF5722] text-white font-black text-xs px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000] rotate-[4deg]">
              PORTFOLIO 2026
            </div>
            <p className="text-base sm:text-lg md:text-xl font-bold leading-relaxed text-black">
              I build modern, high-performance, and interactive web applications using <span className="bg-[#00F0FF] px-2 py-0.5 rounded border border-black font-black">React</span>, <span className="bg-[#CCFF00] px-2 py-0.5 rounded border border-black font-black">Node.js</span>, and <span className="bg-[#FF66C4] text-black px-2 py-0.5 rounded border border-black font-black">PostgreSQL</span>.
            </p>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center items-center gap-5 mb-10">
            <a
              href="https://www.linkedin.com/in/drajat-wibowo-036688392/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#00F0FF] text-black p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_0px_#000] transition-all text-2xl"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://github.com/Mogumoon"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FF66C4] text-black p-4 rounded-2xl border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_0px_#000] transition-all text-2xl"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a
              href="#projects"
              className="bg-[#FF5722] hover:bg-[#FF7A00] text-white font-black text-lg px-8 py-4 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#000] transition-all uppercase tracking-wider"
            >
              My Project 📂
            </a>

            <a
              href="#contact"
              className="bg-[#CCFF00] hover:bg-[#FFE600] text-black font-black text-lg px-8 py-4 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_#000] hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[9px_9px_0px_0px_#000] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_#000] transition-all uppercase tracking-wider"
            >
              Contact Me 📩
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-[#FFE600] border-y-4 border-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase inline-block bg-white text-black px-6 py-3 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_#000] rotate-[-1deg]">
              About <span className="bg-[#00F0FF] text-black px-3 py-1 rounded-xl border-2 border-black ml-2">Me</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-12 gap-10 items-center">
            {/* Profile Avatar Card */}
            <div className="md:col-span-5 flex justify-center">
              <div className="relative bg-[#FF66C4] p-4 rounded-3xl border-4 border-black shadow-[10px_10px_0px_0px_#000] rotate-[-2deg] hover:rotate-0 transition-transform">
                <img
                  src={profile}
                  alt="Drajat Wibowo Profile"
                  className="w-72 h-72 sm:w-80 sm:h-80 object-cover rounded-2xl border-3 border-black bg-white"
                />
                <div className="absolute -bottom-4 -left-4 bg-[#CCFF00] text-black font-black text-xs px-4 py-2 rounded-xl border-3 border-black shadow-[3px_3px_0px_0px_#000] rotate-[3deg]">
                  🔥 READY FOR HIRE
                </div>
              </div>
            </div>

            {/* About Text Content */}
            <div className="md:col-span-7">
              <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl p-8 text-black mb-8">
                <h3 className="text-2xl font-black mb-4 flex items-center gap-2">
                  <span>Passionate Full Stack Developer</span>
                  <span className="text-xl">💻</span>
                </h3>

                <p className="text-base sm:text-lg font-bold leading-relaxed mb-4">
                  I specialize in crafting high-impact web applications from scratch, delivering seamless user experiences combined with solid backend infrastructure.
                </p>

                <p className="text-sm sm:text-base font-semibold text-gray-800 leading-relaxed">
                  Deeply rooted in modern JavaScript technologies, I turn complex problems into elegant, user-friendly solutions using React, Node.js, Express, and PostgreSQL.
                </p>
              </div>

              {/* Tech Stack Sticker Grid */}
              <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl p-6 sm:p-8">
                <h4 className="font-black text-xl mb-6 uppercase tracking-wider flex items-center gap-2">
                  <span>Tech Stack & Tools</span>
                  <span className="bg-[#FF5722] text-white text-xs px-2.5 py-1 rounded-md border border-black">10 TECHS</span>
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                  {techStack.map((tech, idx) => {
                    const IconComponent = tech.icon;
                    return (
                      <div
                        key={idx}
                        className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_#000] ${tech.color} hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[5px_5px_0px_0px_#000] transition-all cursor-pointer group`}
                      >
                        <IconComponent className="text-3xl mb-1.5 group-hover:scale-110 transition-transform" />
                        <span className="text-xs font-black tracking-tight">{tech.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-[#FFFDF5]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase inline-block bg-[#FF5722] text-white px-6 py-3 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_#000] rotate-[1deg]">
              My <span className="bg-[#FFE600] text-black px-3 py-1 rounded-xl border-2 border-black ml-2">Projects</span>
            </h2>
            <p className="text-base sm:text-lg font-bold text-gray-700 mt-4 max-w-xl mx-auto">
              Check out some of my recent web development projects below!
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl overflow-hidden hover:translate-x-[-3px] hover:translate-y-[-3px] hover:shadow-[12px_12px_0px_0px_#000] transition-all duration-200 flex flex-col justify-between"
              >
                {/* Project Image Container */}
                <div className="relative h-56 border-b-4 border-black overflow-hidden bg-black">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                  <div className={`absolute top-3 left-3 ${project.bgColor} text-black font-black text-xs uppercase px-3 py-1 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_#000]`}>
                    {project.tag}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-2xl font-black mb-3 text-black tracking-tight flex items-center justify-between">
                      <span>{project.title}</span>
                      <span className="text-lg">⚡</span>
                    </h3>
                    <p className="text-sm font-semibold text-gray-800 leading-relaxed mb-6">
                      {project.desc}
                    </p>
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-[#FFE600] hover:bg-[#00F0FF] text-black font-black text-center py-3 px-6 rounded-xl border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_0px_#000] transition-all uppercase tracking-wider text-sm block"
                  >
                    View Project 🌐
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-24 px-6 bg-[#00F0FF] border-t-4 border-black"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight uppercase inline-block bg-white text-black px-6 py-3 rounded-2xl border-4 border-black shadow-[6px_6px_0px_0px_#000] rotate-[-1deg]">
              Contact <span className="bg-[#FF66C4] text-black px-3 py-1 rounded-xl border-2 border-black ml-2">Me</span>
            </h2>
            <p className="text-base sm:text-lg font-extrabold text-black mt-4 max-w-xl mx-auto">
              Have a project in mind or want to collaborate? Let's connect! ☕
            </p>
          </div>

          {/* Contact Neo Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Gmail Card */}
            <div className="bg-[#FFE600] text-black border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl p-8 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_#000] transition-all text-center flex flex-col items-center">
              <div className="bg-white p-4 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_#000] mb-6 text-3xl text-red-500">
                <FaEnvelope />
              </div>
              <h3 className="text-2xl font-black mb-2 uppercase tracking-wide">Gmail</h3>
              <p className="font-extrabold text-sm sm:text-base break-all bg-white px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] w-full">
                drajatwibowo001@gmail.com
              </p>
            </div>

            {/* LinkedIn Card */}
            <div className="bg-[#FF66C4] text-black border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl p-8 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_#000] transition-all text-center flex flex-col items-center">
              <div className="bg-white p-4 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_#000] mb-6 text-3xl text-blue-600">
                <FaLinkedin />
              </div>
              <h3 className="text-2xl font-black mb-2 uppercase tracking-wide">LinkedIn</h3>
              <a
                href="https://www.linkedin.com/in/drajat-wibowo-036688392/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-extrabold text-sm sm:text-base break-all bg-white hover:bg-[#FFE600] px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] w-full block transition-colors"
              >
                Drajat Wibowo
              </a>
            </div>

            {/* Location Card */}
            <div className="bg-[#CCFF00] text-black border-4 border-black shadow-[8px_8px_0px_0px_#000] rounded-3xl p-8 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_#000] transition-all text-center flex flex-col items-center">
              <div className="bg-white p-4 rounded-2xl border-3 border-black shadow-[3px_3px_0px_0px_#000] mb-6 text-3xl text-emerald-600">
                <FaMapMarkerAlt />
              </div>
              <h3 className="text-2xl font-black mb-2 uppercase tracking-wide">Location</h3>
              <p className="font-extrabold text-sm sm:text-base bg-white px-3 py-1.5 rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_#000] w-full">
                Bekasi City, Indonesia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-[#FFE600] border-t-4 border-black py-8 text-center font-black text-sm sm:text-base tracking-wider uppercase">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>© 2026 DRAJAT WIBOWO — FULL STACK DEVELOPER</span>
          <span className="bg-[#FF5722] text-white px-4 py-1 rounded-xl border-2 border-white text-xs">
            NEO BRUTALISM EDITION
          </span>
        </div>
      </footer>
    </div>
  );
}
