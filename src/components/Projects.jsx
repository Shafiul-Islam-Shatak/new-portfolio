import { Github, ExternalLink } from "lucide-react";
import masalaManager from "../assets/images/masalaManager.jpg";
import bestDeals from "../assets/images/bestDeals.jpg";
import associatePulse from "../assets/images/associatePulse.jpg";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MacOsButtons = () => (
  <div className="flex gap-2 mb-4">
    <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors shadow-md" />
    <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors shadow-md" />
    <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors shadow-md" />
  </div>
);

const ProjectShowcase = () => {
  const projects = [
    {
      title: "Multi-Vendor eCommerce Platform",
      description:
        "The goal of this project is to build a robust and scalable Multi-Vendor eCommerce Platform that enables multiple vendors to sell their products, while buyers can browse, search, and purchase products from different vendors on a single platform. This platform aims to create an online marketplace where multiple vendors can manage their products independently, while the platform owner can oversee the entire system.By utilizing the MERN (MongoDB, Express, React, Node.js) stack, the platform will offer modern, efficient, and secure solutions for both vendors and customers. It will also integrate modern technologies such as Redux for state management.",
      tags: ["ReactJS", "Noje.js", "MongoDB" , "Express.js" , "JWT" , "Firebase"],
      links: {
        github: "https://github.com/Shafiul-Islam-Shatak/Best-Deals",
        demo: "https://best-deal-909.web.app",
      },
      image: bestDeals,
      featured: true,
    },
    {
      title: "Local Food Sale and Purchase Platform",
      description:
        "This site is mainly a Restaurant Management system. User can upload their recipe / food . And user also can buy a food from this site. A user can see his order food list. He can delete and also update the cart. A food owner can also update his foods.",
      tags: ["ReactJS", "Noje.js", "MongoDB" , "Express.js" , "JWT" , "Firebase"],
      links: {
        github: "https://github.com/Shafiul-Islam-Shatak/Masala-Manager",
        demo: "https://masala-manager.web.app",
      },
      image: masalaManager,
      featured: true,
    },
    {
      title: "Employee Management Platform",
      description:
        "This Project is based on a Company employee management system. There are 3 roles in this site. Employee , HR and Admin. Employee can see his task and upload his task, and can see payment history, HR can pay his employee. HR can approve a employee after hiring. Admin can fire and employee and others",
      tags: ["ReactJS", "Noje.js", "MongoDB" , "Express.js" , "JWT" , "Firebase"],
      links: {
        github: "https://github.com/Shafiul-Islam-Shatak/Associate-Pulse",
        demo: "https://associate-pulse.web.app",
      },
      image: associatePulse,
      featured: true,
    },
  ];

  return (
    <div className="pt-40 min-h-screen bg-[#0f1629] p-8 text-slate-100 ">
      <div className="max-w-7xl mx-auto space-y-12 mb-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center group rounded-lg p-[2px] bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-500 bg-[length:400%_400%] animate-gradient-xy hover:bg-[length:100%_100%] transition-all duration-700 shadow-lg"
          >
            {/* Image Section */}
            <div className="md:w-1/2 overflow-hidden rounded-lg">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            {/* Text Section */}
            <Card className="md:w-1/2 bg-gradient-to-br from-slate-800 to-gray-900 rounded-lg overflow-hidden shadow-md transition-transform duration-500 group-hover:scale-105 group-hover:shadow-2xl p-6">
              <MacOsButtons />

              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-emerald-400 text-sm font-mono mb-2 tracking-wide uppercase">
                      Featured Project
                    </div>
                    <CardTitle className="text-slate-100 text-3xl font-bold">
                      {project.title}
                    </CardTitle>
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.links.github}
                      className="text-slate-400 hover:text-emerald-400 transition-all duration-300 transform hover:scale-125"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github size={22} />
                    </a>
                    <a
                      href={project.links.demo}
                      className="text-slate-400 hover:text-emerald-400 transition-all duration-300 transform hover:scale-125"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={22} />
                    </a>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="mt-4">
                <p className="text-slate-300 mb-6 text-lg leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 text-sm font-medium rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 text-gray-900 shadow-lg hover:shadow-xl hover:scale-105 transform transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

     
    </div>
  );
};

export default ProjectShowcase;
