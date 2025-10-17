import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";

// type NavItem = {
//   name: string;
//   href: string;
// };

export const Nav = () => {
  //   const navItems: NavItem[] = [
  //     { name: "About", href: "#about" },
  //     { name: "Experience", href: "#experience" },
  //     { name: "Projects", href: "#projects" },
  //     { name: "Contact", href: "#contact" },
  //   ];
  const [active, setActive] = useState("");

  const menuItems = [
    "ABOUT",
    "EXPERIENCE",
    "PROJECTS",
    "CERTIFICATES",
    "CONTACT",
  ];

  useEffect(() => {
    const sections = menuItems.map((id) => document.getElementById(id));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        threshold: 0.8, // มองว่า "ถึง section นั้น" เมื่อเห็น 40% ของ section
      }
    );

    sections.forEach((sec) => sec && observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  const handleViewResume = () => {
    const pdfUrl = "/resume.pdf";
    window.open(pdfUrl, "_blank");
  };

  return (
    <div className="min-h-screen  text-white flex flex-col   justify-center px-4">
      <div className="relative w-28 h-28 mb-6">
        <img
          src="/photo.png"
          alt="avatar"
          className="rounded-full border-4 border-blue-500 shadow-lg w-full h-full object-cover"
        />
      </div>

      <h1 className="text-3xl font-bold text-left">Chayut Sangkadamrong</h1>
      <p className="text-gray-300 mt-2 text-lg text-left">
        Computer Engineering
      </p>

      <div className="mt-8">
        <button
          onClick={handleViewResume}
          className="px-3 py-1.5 bg-blue-500 border-2 cursor-pointer border-blue-600  hover:bg-blue-600 rounded-lg transition"
        >
          <span className="inline-block animate-moveArrow">➜</span>
          <span className="text-white ml-3">View Resume</span>
        </button>
      </div>

      {/* Navigation */}
      <div className="flex flex-col gap-4 text-xs mt-8 font-medium">
        {menuItems.map((item) => (
          <a
            key={item}
            href={`#${item}`}
            className="flex items-center gap-3 group focus:outline-none cursor-pointer"
          >
            {/* เส้นข้างหน้า */}
            <span
              className={`h-0.5 transition-all duration-300 ${
                active === item
                  ? "w-10 bg-white"
                  : "w-6 bg-gray-500 group-hover:w-10 group-hover:bg-gray-300"
              }`}
            ></span>

            {/* ข้อความ */}
            <span
              className={`tracking-wide transition-colors font-bold uppercase duration-300 ${
                active === item
                  ? "text-white"
                  : "text-gray-400 group-hover:text-gray-200"
              }`}
            >
              {item}
            </span>
          </a>
        ))}
      </div>

      {/* Social Icons */}
      <div className="flex gap-4 mt-10">
        <a
          href="https://github.com/Did85258"
          className="p-2 cursor-pointer bg-gray-700 border-2 border-gray-600  hover:bg-gray-600 rounded-lg transition"
        >
          <FaGithub size={24} />
        </a>
      </div>
    </div>
  );
};
