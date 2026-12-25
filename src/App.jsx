import { useEffect, useRef, useState } from "react";
import { profile, project1, project2, project3, project4 } from "./img";
import {
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaNodeJs,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";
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
  const progressRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const handleScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { label: "Home", href: "#home", num: "01" },
    { label: "About", href: "#about", num: "02" },
    { label: "Projects", href: "#projects", num: "03" },
    { label: "Contact", href: "#contact", num: "04" },
  ];

  const projects = [
    {
      title: "Daud-Sensei",
      desc: "Interactive learning platform tailored for Japanese language students with smart tools.",
      link: "https://daud-sensei.vercel.app",
      image: project1,
      tag: "React & Vercel",
      bgColor: "bg-[#FFD93D]",
    },
    {
      title: "videobelajar",
      desc: "Full-stack course marketplace dashboard with complete video learning management.",
      link: "https://videobelajarcrud.vercel.app/",
      image: project2,
      tag: "Full Stack",
      bgColor: "bg-[#6BCB77]",
    },
    {
      title: "Tracking Keuanganku",
      desc: "Frontend financial tracking app that helps users record and monitor their expenses accurately.",
      link: "https://tracking-keuanganku.vercel.app",
      image: project3,
      tag: "Frontend",
      bgColor: "bg-[#FF6B9D]",
    },
    {
      title: "Campus Thrift",
      desc: "Campus marketplace for pre-loved student goods with offers, wishlist, and COD flows.",
      link: "https://campus-thrift-psi.vercel.app/",
      image: project4,
      tag: "Full Stack",
      bgColor: "bg-[#B983FF]",
    },
  ];

  const techStack = [
    { name: "HTML5", icon: FaHtml5, color: "bg-[#FF6B6B] text-white" },
    { name: "CSS3", icon: FaCss3Alt, color: "bg-[#4D96FF] text-white" },
    { name: "TAILWIND", icon: SiTailwindcss, color: "bg-[#4DD4E8] text-black" },
    { name: "JAVASCRIPT", icon: SiJavascript, color: "bg-[#FFD93D] text-black" },
    { name: "REACT", icon: FaReact, color: "bg-[#61DAFB] text-black" },
    { name: "NODE.JS", icon: FaNodeJs, color: "bg-[#6BCB77] text-black" },
    { name: "EXPRESS", icon: SiExpress, color: "bg-[#B983FF] text-white" },
    { name: "POSTGRES", icon: SiPostgresql, color: "bg-[#336791] text-white" },
    { name: "POSTMAN", icon: SiPostman, color: "bg-[#FF8B5E] text-black" },
    { name: "VITE", icon: SiVite, color: "bg-[#FF6B9D] text-black" },
  ];

  const stats = [
    { value: "04", label: "Quests Done" },
    { value: "10", label: "Items Equipped" },
    { value: "24/7", label: "Grind Mode" },
  ];

  const attributes = [
    { label: "FRONTEND", value: 9, color: "bg-[#6BCB77]" },
    { label: "BACKEND", value: 8, color: "bg-[#4D96FF]" },
    { label: "UI / UX", value: 8, color: "bg-[#FF6B9D]" },
    { label: "PROBLEM SOLVING", value: 9, color: "bg-[#FFD93D]" },
  ];

  return (
    <div className="bg-[#FFF4E2] text-[#1B1B2F] min-h-screen font-body selection:bg-[#FFD93D] selection:text-[#1B1B2F]">
      <div
        ref={progressRef}
        className="fixed top-0 left-0 h-1.5 w-full bg-[#FFD93D] z-[60] origin-left scale-x-0"
        aria-hidden="true"
      />

      <nav className="fixed top-0 left-0 w-full bg-[#1B1B2F] text-white z-50 border-b-4 border-[#FFD93D]">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3">
          <a href="#home" className="group flex items-center gap-3">
            <span className="grid place-items-center w-10 h-10 bg-[#FFD93D] text-[#1B1B2F] font-pixel text-xs border-4 border-[#1B1B2F] shadow-[3px_3px_0_0_#FF6B9D] group-hover:-translate-y-0.5 transition-transform">
              DW
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-pixel text-[9px] sm:text-[10px] tracking-tight">
                DRAJAT.DEV
              </span>
              <span className="font-pixel text-[7px] text-[#6BCB77]">
                PLAYER 01
              </span>
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-1 font-pixel text-[8px] lg:text-[9px] uppercase">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="flex items-baseline gap-2 px-3 py-2.5 border-2 border-transparent hover:bg-[#FFD93D] hover:text-[#1B1B2F] hover:border-[#1B1B2F] transition-colors"
                >
                  <span className="text-[#6BCB77] text-[7px]">{link.num}</span>
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 bg-[#FF6B9D] text-white font-pixel text-[9px] uppercase px-4 py-3 border-2 border-white shadow-[4px_4px_0_0_#FFD93D] hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#FFD93D] transition-all"
          >
            Hire me ▶
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden bg-[#FFD93D] text-[#1B1B2F] p-2 border-2 border-white shadow-[3px_3px_0_0_#FF6B9D] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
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

        {isOpen && (
          <div className="md:hidden bg-[#1B1B2F] border-t-2 border-[#FFD93D] px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between bg-[#FFF4E2] text-[#1B1B2F] font-pixel text-[9px] uppercase p-4 border-4 border-[#1B1B2F] shadow-[4px_4px_0_0_#FFD93D]"
              >
                <span>{link.label}</span>
                <span className="text-[#4D96FF]">{link.num}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 bg-[#FF6B9D] text-white font-pixel text-[9px] uppercase p-4 border-4 border-[#1B1B2F] shadow-[4px_4px_0_0_#FFD93D]"
            >
              Hire me ▶
            </a>
          </div>
        )}
      </nav>

      <section id="home" className="relative overflow-hidden bg-pixel-grid pt-28 sm:pt-32 pb-16 px-5 sm:px-6">
        <div className="absolute top-40 left-4 pixel-spark animate-pixel-bob hidden sm:block" aria-hidden="true" />
        <div
          className="absolute top-60 right-10 w-3 h-3 bg-[#FF6B9D] animate-blink hidden sm:block"
          aria-hidden="true"
        />
        <div
          className="absolute bottom-24 left-1/3 w-3 h-3 bg-[#4D96FF] animate-pixel-bob hidden lg:block"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <div
                className="animate-pop inline-flex items-center gap-2 bg-[#FFD93D] font-pixel text-[8px] sm:text-[9px] uppercase px-3 py-2.5 border-4 border-[#1B1B2F] pixel-shadow-sm mb-7"
                style={{ animationDelay: "0.02s" }}
              >
                <span className="w-2 h-2 bg-[#FF6B9D] animate-blink" />
                Insert coin — New game
              </div>

              <h1
                className="animate-pop font-pixel uppercase leading-[1.5] text-[28px] sm:text-5xl xl:text-[56px] tracking-tight mb-6"
                style={{ animationDelay: "0.05s" }}
              >
                <span className="block">Drajat</span>
                <span className="block text-[#4D96FF] text-shadow-pixel-pink">Wibowo</span>
              </h1>

              <div
                className="animate-pop inline-flex items-center gap-2.5 bg-[#1B1B2F] text-white px-3 py-2.5 mb-7 border-4 border-[#1B1B2F] pixel-shadow-sm"
                style={{ animationDelay: "0.08s" }}
              >
                <span className="w-2.5 h-2.5 bg-[#6BCB77] animate-blink" />
                <span className="font-pixel text-[8px] sm:text-[9px] uppercase tracking-wider">
                  Full Stack Developer
                </span>
                <span className="font-pixel text-[#FFD93D] animate-blink text-[10px]">▌</span>
              </div>

              <p
                className="animate-pop text-lg sm:text-xl font-body font-semibold leading-snug max-w-xl mb-8 bg-white border-4 border-[#1B1B2F] p-4 sm:p-5 shadow-[5px_5px_0_0_#1B1B2F] text-[#1B1B2F]"
                style={{ animationDelay: "0.11s" }}
              >
                Hi, I'm <span className="bg-[#FFD93D] px-1 border-2 border-[#1B1B2F]">Drajat</span>. I turn complex ideas into fast, accessible, and bold web experiences with{" "}
                <span className="bg-[#4DD4E8] px-1 border-2 border-[#1B1B2F]">React</span>,{" "}
                <span className="bg-[#6BCB77] px-1 border-2 border-[#1B1B2F]">Node.js</span>, and{" "}
                <span className="bg-[#B983FF] px-1 border-2 border-[#1B1B2F]">PostgreSQL</span>.
              </p>

              <div
                className="animate-pop flex flex-col sm:flex-row gap-4 mb-9"
                style={{ animationDelay: "0.14s" }}
              >
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center gap-3 bg-[#FF6B9D] text-white font-pixel text-[9px] sm:text-[10px] uppercase px-6 py-4 border-4 border-[#1B1B2F] pixel-shadow hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#1B1B2F] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_0_#1B1B2F] transition-all"
                >
                  Start quest ▶
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 bg-white text-[#1B1B2F] font-pixel text-[9px] sm:text-[10px] uppercase px-6 py-4 border-4 border-[#1B1B2F] pixel-shadow hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#1B1B2F] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0_0_#1B1B2F] transition-all"
                >
                  Send mail ✉
                </a>
              </div>

              <div
                className="animate-pop flex flex-wrap items-center gap-3"
                style={{ animationDelay: "0.17s" }}
              >
                <span className="font-pixel text-[8px] uppercase tracking-widest">
                  Find me
                </span>
                <span className="w-6 h-1 bg-[#1B1B2F]" />
                <a
                  href="https://www.linkedin.com/in/drajat-wibowo-036688392/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="grid place-items-center w-11 h-11 bg-[#4D96FF] text-white border-4 border-[#1B1B2F] shadow-[3px_3px_0_0_#1B1B2F] hover:-translate-y-1 hover:bg-[#FFD93D] hover:text-[#1B1B2F] transition-all text-lg"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://github.com/Mogumoon"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="grid place-items-center w-11 h-11 bg-[#B983FF] text-white border-4 border-[#1B1B2F] shadow-[3px_3px_0_0_#1B1B2F] hover:-translate-y-1 hover:bg-[#FFD93D] hover:text-[#1B1B2F] transition-all text-lg"
                >
                  <FaGithub />
                </a>
                <a
                  href="mailto:drajatwibowo001@gmail.com"
                  aria-label="Email"
                  className="grid place-items-center w-11 h-11 bg-[#6BCB77] text-[#1B1B2F] border-4 border-[#1B1B2F] shadow-[3px_3px_0_0_#1B1B2F] hover:-translate-y-1 hover:bg-[#FFD93D] transition-all text-lg"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 relative animate-pop" style={{ animationDelay: "0.04s" }}>
              <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#4D96FF] border-4 border-[#1B1B2F]" />
              <div className="relative bg-white border-4 border-[#1B1B2F] pixel-shadow-lg">
                <div className="flex items-center justify-between bg-[#1B1B2F] text-[#FFD93D] px-3 py-2.5">
                  <span className="font-pixel text-[8px]">CHARACTER SELECT</span>
                  <span className="flex gap-1.5">
                    <span className="w-2 h-2 bg-[#FF6B9D]" />
                    <span className="w-2 h-2 bg-[#FFD93D]" />
                    <span className="w-2 h-2 bg-[#6BCB77]" />
                  </span>
                </div>

                <div className="p-3">
                  <div className="relative border-4 border-[#1B1B2F] overflow-hidden bg-[#1B1B2F]">
                    <img
                      src={profile}
                      alt="Drajat Wibowo"
                      width="736"
                      height="736"
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="pixelated w-full aspect-[4/5] object-cover hover:scale-[1.03] transition-transform duration-200"
                    />
                    <span className="absolute top-2 left-2 bg-[#FFD93D] font-pixel text-[8px] px-2 py-1.5 border-2 border-[#1B1B2F]">
                      LVL 99
                    </span>
                    <span className="absolute bottom-2 right-2 flex items-center gap-1.5 bg-[#1B1B2F] text-[#6BCB77] font-pixel text-[7px] px-2 py-1.5 border-2 border-[#6BCB77]">
                      <span className="w-1.5 h-1.5 bg-[#6BCB77] animate-blink" />
                      ONLINE
                    </span>
                  </div>

                  <div className="mt-3 bg-[#FFF4E2] border-4 border-[#1B1B2F] p-2.5">
                    <div className="flex items-center justify-between font-pixel text-[8px] mb-2">
                      <span>HP</span>
                      <span className="text-[#FF6B6B]">800 / 800</span>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-3 flex-1 border-2 border-[#1B1B2F] ${i < 8 ? "bg-[#6BCB77]" : "bg-white"}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-3">
                    <div className="flex-1 bg-[#1B1B2F] text-[#FFD93D] font-pixel text-[8px] uppercase px-2 py-2.5 text-center border-2 border-[#1B1B2F]">
                      Drajat Wibowo
                    </div>
                    <div className="bg-[#6BCB77] text-[#1B1B2F] font-pixel text-[8px] uppercase px-2 py-2.5 border-2 border-[#1B1B2F]">
                      DEV
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="absolute -top-4 -left-3 sm:-left-6 bg-[#FFD93D] font-pixel text-[8px] uppercase px-3 py-2.5 border-4 border-[#1B1B2F] shadow-[4px_4px_0_0_#1B1B2F] animate-pixel-float"
                style={{ "--rot": "-6deg", animationDelay: "0.25s" }}
              >
                ★ Full Stack
              </div>
              <div
                className="absolute -bottom-4 -right-2 sm:-right-5 bg-[#6BCB77] font-pixel text-[8px] uppercase px-3 py-2.5 border-4 border-[#1B1B2F] shadow-[4px_4px_0_0_#1B1B2F] animate-pixel-float-slow"
                style={{ "--rot": "5deg", animationDelay: "0.4s" }}
              >
                ◆ Bekasi, ID
              </div>
            </div>
          </div>

          <div className="reveal mt-14 grid sm:grid-cols-3 border-4 border-[#1B1B2F] bg-white pixel-shadow divide-y-4 sm:divide-y-0 sm:divide-x-4 divide-[#1B1B2F]">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="p-5 sm:p-6 text-center group hover:bg-[#FFD93D] transition-colors"
              >
                <div className="font-pixel text-xl sm:text-2xl mb-2 group-hover:-rotate-2 transition-transform">
                  {stat.value}
                </div>
                <div className="font-pixel text-[8px] uppercase tracking-wider text-[#1B1B2F]/70 group-hover:text-[#1B1B2F]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#1B1B2F] border-y-4 border-[#1B1B2F] py-3 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center whitespace-nowrap" aria-hidden={copy === 1}>
              {["React", "Node.js", "Express", "PostgreSQL", "Tailwind", "JavaScript", "Vite", "Postman"].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-6 px-4 text-[#FFD93D] font-pixel text-[9px] sm:text-[11px] uppercase tracking-widest"
                >
                  {item}
                  <span className="text-[#FF6B9D]">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="about" className="relative overflow-hidden py-20 sm:py-24 px-5 sm:px-6 bg-[#FFD93D] border-b-4 border-[#1B1B2F] bg-pixel-grid">
        <div className="max-w-7xl mx-auto">
          <div className="reveal mb-12">
            <span className="inline-block bg-[#1B1B2F] text-[#FFD93D] font-pixel text-[8px] uppercase tracking-widest px-3 py-2.5 mb-5">
              Stage 02 / About
            </span>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
              <h2 className="font-pixel text-xl sm:text-3xl lg:text-4xl uppercase leading-[1.6] max-w-3xl">
                Player{" "}
                <span className="inline-block bg-white px-2 border-4 border-[#1B1B2F] shadow-[6px_6px_0_0_#FF6B9D] my-1">
                  profile
                </span>
              </h2>
              <div className="bg-[#1B1B2F] text-[#FFD93D] border-4 border-[#1B1B2F] px-4 py-3 shadow-[5px_5px_0_0_#4D96FF] max-w-xs">
                <p className="font-pixel text-[7px] sm:text-[8px] uppercase leading-relaxed">
                  Building since 2023 — one bold interface at a time.
                </p>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="reveal lg:col-span-7 bg-white border-4 border-[#1B1B2F] pixel-shadow">
              <div className="flex items-center justify-between bg-[#1B1B2F] text-[#FFD93D] px-4 py-3">
                <span className="font-pixel text-[8px] uppercase">Class: Full Stack Dev</span>
                <span className="flex gap-1.5">
                  <span className="w-2 h-2 bg-[#FF6B9D]" />
                  <span className="w-2 h-2 bg-[#FFD93D]" />
                  <span className="w-2 h-2 bg-[#6BCB77]" />
                </span>
              </div>
              <div className="p-6 sm:p-8">
                <p className="font-body text-xl sm:text-2xl font-bold leading-snug mb-5">
                  I'm a full stack developer focused on interfaces that feel as good as they perform.
                </p>
                <p className="font-body text-base sm:text-lg font-semibold text-[#1B1B2F]/80 leading-relaxed mb-3">
                  From pixel-perfect frontends to reliable APIs, I take ideas from prototype to production. I care about performance, accessibility, and the small details people notice.
                </p>
                <p className="font-body text-base font-semibold text-[#1B1B2F]/80 leading-relaxed mb-6">
                  Deeply rooted in modern JavaScript, I build with React, Node.js, Express, and PostgreSQL.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="font-pixel text-[7px] uppercase bg-[#4D96FF] text-white px-2 py-1.5 border-2 border-[#1B1B2F]">
                    Bekasi, ID
                  </span>
                  <span className="font-pixel text-[7px] uppercase bg-[#6BCB77] px-2 py-1.5 border-2 border-[#1B1B2F]">
                    Open to work
                  </span>
                  <span className="font-pixel text-[7px] uppercase bg-[#FF6B9D] text-white px-2 py-1.5 border-2 border-[#1B1B2F]">
                    Coffee powered
                  </span>
                </div>
              </div>
            </div>

            <div className="reveal lg:col-span-5 bg-[#1B1B2F] text-white border-4 border-[#1B1B2F] pixel-shadow p-6 sm:p-7" style={{ transitionDelay: "0.04s" }}>
              <div className="flex items-center justify-between mb-7">
                <h3 className="font-pixel text-[10px] uppercase text-[#6BCB77]">
                  Attributes
                </h3>
                <span className="font-pixel text-[#FFD93D] animate-blink">▌</span>
              </div>
              <div className="space-y-5">
                {attributes.map((attr) => (
                  <div key={attr.label}>
                    <div className="flex items-center justify-between font-pixel text-[7px] uppercase mb-2">
                      <span className="text-white/80">{attr.label}</span>
                      <span className="text-[#FFD93D]">{attr.value * 10}%</span>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-3 flex-1 border-2 ${i < attr.value ? `${attr.color} border-[#1B1B2F]` : "bg-white/10 border-white/20"}`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-7 bg-[#FFD93D] text-[#1B1B2F] font-pixel text-[8px] uppercase tracking-wider text-center px-3 py-3 border-2 border-white">
                Ready for hire
              </div>
            </div>

            <div className="reveal lg:col-span-12 bg-white border-4 border-[#1B1B2F] pixel-shadow">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#1B1B2F] text-[#FFD93D] px-4 py-3">
                <h3 className="font-pixel text-[8px] sm:text-[9px] uppercase">
                  Inventory / Tech Stack
                </h3>
                <span className="bg-[#FF6B9D] text-white font-pixel text-[7px] px-2 py-1 border-2 border-white">
                  10 ITEMS
                </span>
              </div>
              <div className="p-5 sm:p-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
                {techStack.map((tech) => {
                  const IconComponent = tech.icon;
                  return (
                    <div
                      key={tech.name}
                      className="group flex items-center gap-3 bg-[#FFF4E2] p-3 border-3 border-[#1B1B2F] shadow-[3px_3px_0_0_#1B1B2F] hover:-translate-y-1 hover:shadow-[5px_5px_0_0_#1B1B2F] transition-all cursor-pointer"
                    >
                      <span className={`grid place-items-center w-9 h-9 shrink-0 border-2 border-[#1B1B2F] ${tech.color}`}>
                        <IconComponent className="text-lg group-hover-wiggle" />
                      </span>
                      <span className="font-pixel text-[7px] leading-relaxed">{tech.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="relative py-20 sm:py-24 px-5 sm:px-6 bg-[#FFF4E2] bg-pixel-grid">
        <div className="max-w-7xl mx-auto">
          <div className="reveal mb-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div>
              <span className="inline-block bg-[#1B1B2F] text-[#6BCB77] font-pixel text-[8px] uppercase tracking-widest px-3 py-2.5 mb-5">
                Stage 03 / Quests
              </span>
              <h2 className="font-pixel text-xl sm:text-3xl lg:text-4xl uppercase leading-[1.6]">
                Selected{" "}
                <span className="inline-block bg-[#FF6B9D] text-white px-2 border-4 border-[#1B1B2F] shadow-[6px_6px_0_0_#1B1B2F] my-1">
                  quests
                </span>
              </h2>
            </div>
            <p className="font-body text-base sm:text-lg font-bold max-w-sm border-l-4 border-[#1B1B2F] pl-4">
              A few recent projects — from learning platforms to full-stack dashboards.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="reveal h-full"
                style={{ transitionDelay: `${index * 0.05}s` }}
              >
                <article className="group h-full bg-white border-4 border-[#1B1B2F] pixel-shadow hover:-translate-y-2 hover:shadow-[10px_10px_0_0_#1B1B2F] transition-all flex flex-col">
                  <div className="flex items-center justify-between bg-[#1B1B2F] px-4 py-3">
                    <span className="font-pixel text-[8px] text-[#FFD93D]">
                      QUEST {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={`${project.bgColor} text-[#1B1B2F] font-pixel text-[6px] uppercase px-2 py-1 border-2 border-[#1B1B2F]`}>
                      {project.tag}
                    </span>
                  </div>

                  <div className="relative h-52 overflow-hidden border-b-4 border-[#1B1B2F] bg-[#1B1B2F]">
                    <img
                      src={project.image}
                      alt={project.title}
                      width="1200"
                      height="600"
                      loading="lazy"
                      decoding="async"
                      className="pixelated w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>

                  <div className="p-5 sm:p-6 flex flex-col flex-grow">
                    <h3 className="font-pixel text-sm sm:text-base uppercase leading-relaxed mb-3 flex items-start justify-between gap-3">
                      <span>{project.title}</span>
                      <span className="text-[#FFD93D] group-hover-wiggle">★</span>
                    </h3>
                    <p className="font-body text-base font-semibold text-[#1B1B2F]/80 leading-snug mb-6">
                      {project.desc}
                    </p>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto inline-flex items-center justify-between gap-3 bg-[#FFD93D] text-[#1B1B2F] font-pixel text-[8px] uppercase px-4 py-3.5 border-3 border-[#1B1B2F] shadow-[4px_4px_0_0_#1B1B2F] hover:bg-[#FF6B9D] hover:text-white hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#1B1B2F] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
                    >
                      Play quest
                      <span className="group-hover:translate-x-1 transition-transform">▶</span>
                    </a>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative py-20 sm:py-24 px-5 sm:px-6 bg-[#4D96FF] border-y-4 border-[#1B1B2F] bg-pixel-grid-light">
        <div className="max-w-7xl mx-auto">
          <div className="reveal mb-12 text-center">
            <span className="inline-block bg-[#1B1B2F] text-[#4D96FF] font-pixel text-[8px] uppercase tracking-widest px-3 py-2.5 mb-5">
              Stage 04 / Contact
            </span>
            <h2 className="font-pixel text-xl sm:text-3xl lg:text-4xl uppercase leading-[1.6] text-white">
              Send{" "}
              <span className="inline-block bg-[#FFD93D] text-[#1B1B2F] px-2 border-4 border-[#1B1B2F] shadow-[6px_6px_0_0_#1B1B2F] my-1">
                message
              </span>
            </h2>
            <p className="font-body text-lg sm:text-xl font-bold text-white mt-5 max-w-xl mx-auto">
              Have a project in mind or just want to say hi? My inbox is always open.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="reveal h-full">
              <a
                href="mailto:drajatwibowo001@gmail.com"
                className="group flex h-full flex-col bg-[#FFD93D] border-4 border-[#1B1B2F] p-6 shadow-[6px_6px_0_0_#1B1B2F] hover:-translate-y-2 hover:shadow-[9px_9px_0_0_#1B1B2F] transition-all"
              >
                <div className="flex items-center justify-between mb-7">
                  <span className="grid place-items-center w-12 h-12 bg-white border-4 border-[#1B1B2F] shadow-[3px_3px_0_0_#1B1B2F] text-xl text-[#FF6B6B] animate-pixel-bob">
                    <FaEnvelope />
                  </span>
                  <FaArrowRight className="text-lg opacity-40 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                </div>
                <p className="font-pixel text-[7px] uppercase tracking-widest text-[#1B1B2F]/60 mb-2">
                  Email me at
                </p>
                <p className="font-pixel text-[9px] leading-relaxed break-all">
                  drajatwibowo001@gmail.com
                </p>
              </a>
            </div>

            <div className="reveal h-full" style={{ transitionDelay: "0.04s" }}>
              <a
                href="https://www.linkedin.com/in/drajat-wibowo-036688392/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col bg-[#FF6B9D] border-4 border-[#1B1B2F] p-6 shadow-[6px_6px_0_0_#1B1B2F] hover:-translate-y-2 hover:shadow-[9px_9px_0_0_#1B1B2F] transition-all"
              >
                <div className="flex items-center justify-between mb-7">
                  <span className="grid place-items-center w-12 h-12 bg-white border-4 border-[#1B1B2F] shadow-[3px_3px_0_0_#1B1B2F] text-xl text-[#4D96FF] animate-pixel-bob" style={{ animationDelay: "0.25s" }}>
                    <FaLinkedin />
                  </span>
                  <FaArrowRight className="text-lg text-white opacity-60 group-hover:translate-x-1 group-hover:opacity-100 transition-all" />
                </div>
                <p className="font-pixel text-[7px] uppercase tracking-widest text-[#1B1B2F]/60 mb-2">
                  Connect on
                </p>
                <p className="font-pixel text-[9px] leading-relaxed text-white">
                  LinkedIn Profile
                </p>
              </a>
            </div>

            <div className="reveal h-full" style={{ transitionDelay: "0.08s" }}>
              <div className="flex h-full flex-col bg-[#6BCB77] border-4 border-[#1B1B2F] p-6 shadow-[6px_6px_0_0_#1B1B2F] hover:-translate-y-2 hover:shadow-[9px_9px_0_0_#1B1B2F] transition-all">
                <div className="flex items-center justify-between mb-7">
                  <span className="grid place-items-center w-12 h-12 bg-white border-4 border-[#1B1B2F] shadow-[3px_3px_0_0_#1B1B2F] text-xl text-[#1B1B2F] animate-pixel-bob" style={{ animationDelay: "0.45s" }}>
                    <FaMapMarkerAlt />
                  </span>
                  <span className="font-pixel text-[7px] uppercase bg-white px-2 py-1 border-2 border-[#1B1B2F]">
                    GMT+7
                  </span>
                </div>
                <p className="font-pixel text-[7px] uppercase tracking-widest text-[#1B1B2F]/60 mb-2">
                  Based in
                </p>
                <p className="font-pixel text-[9px] leading-relaxed">
                  Bekasi City, Indonesia
                </p>
              </div>
            </div>
          </div>

          <div className="reveal mt-10 bg-[#1B1B2F] text-white border-4 border-[#1B1B2F] pixel-shadow-yellow p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="font-pixel text-[8px] uppercase tracking-widest text-[#6BCB77] mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-[#6BCB77] animate-blink" />
                Ready player one?
              </p>
              <p className="font-pixel text-sm sm:text-lg uppercase leading-[1.7]">
                Let's turn it into something <span className="text-[#FFD93D]">real.</span>
              </p>
            </div>
            <a
              href="mailto:drajatwibowo001@gmail.com"
              className="shrink-0 inline-flex items-center justify-center gap-3 bg-[#FFD93D] text-[#1B1B2F] font-pixel text-[9px] uppercase px-5 py-4 border-3 border-white shadow-[4px_4px_0_0_#FF6B9D] hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#FF6B9D] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
            >
              Press start ▶
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#1B1B2F] text-[#FFD93D] pt-5 pb-5 border-t-4 border-[#1B1B2F] overflow-hidden">
        <div className="flex w-max animate-marquee mb-5" aria-hidden="true">
          {[0, 1].map((copy) => (
            <span
              key={copy}
              className="flex items-center gap-5 px-3 font-pixel text-base sm:text-2xl uppercase tracking-tight whitespace-nowrap"
            >
              Drajat Wibowo <span className="text-[#FF6B9D]">◆</span> Full Stack Developer{" "}
              <span className="text-[#6BCB77]">◆</span> Insert Coin{" "}
              <span className="text-[#4D96FF]">◆</span>
            </span>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-5 flex flex-col sm:flex-row justify-between items-center gap-4 border-t-2 border-[#FFD93D]/30">
          <span className="font-pixel text-[7px] sm:text-[8px] uppercase tracking-wider text-center sm:text-left">
            © 2026 Drajat Wibowo — Full Stack Developer
          </span>
          <span className="bg-[#FF6B9D] text-white px-3 py-2 border-2 border-[#FFD93D] font-pixel text-[7px] uppercase tracking-widest">
            Pixel Art Edition
          </span>
        </div>
      </footer>
    </div>
  );
}
