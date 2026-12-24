import { Star } from "lucide-react";
import { memo } from "react";
import Reveal from "../components/Reveal";
import logoSbicard from "../assets/logo_sbicard.png";
import logoFiserv from "../assets/fiserv-logo-orange-ff6600.svg";
import logoAurora from "../assets/aurora_logo.png";

interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  stars: number;
  /** object-fit for the media: logos use contain, photos use cover. */
  fit: "contain" | "cover";
}

const projects: Project[] = [
  {
    title: "Unified Merchant Master",
    description: "Integrated Merchant boarding platform",
    tech: ["GraphQL", "Spring Boot", "Aurora", "AWS", "React"],
    image: logoFiserv,
    stars: 4.9,
    fit: "contain",
  },
  {
    title: "Loan Originations System",
    description: "Loan sourcing, verification and underwriting application",
    tech: ["Spring MVC", "Spring Boot", "JSP", "Oracle"],
    image: logoSbicard,
    stars: 4.9,
    fit: "contain",
  },
  {
    title: "Aurora Healthcare",
    description:
      "Billing, staffing, generating report of all the transactions, process flow management application",
    tech: ["Spring MVC", "Angular", "MySQL", "AWS"],
    image: logoAurora,
    stars: 4.5,
    fit: "contain",
  },
  {
    title: "Middleware APIs",
    description: "RESTful API serving 1M+ requests daily with Redis caching",
    tech: ["Apache Camel", "Spring", "Redis", "Oracle"],
    image:
      "https://images.pexels.com/photos/177598/pexels-photo-177598.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
    stars: 4.7,
    fit: "cover",
  },
];

const Projects = memo(() => {
  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Recent Work</h3>
        <p className="text-gray-600 text-lg">Some projects I'm proud of</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 100}>
            <article className="group relative h-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1.5 transition-all duration-300">
              {/* Gradient accent bar revealed on hover */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
              <div className="h-44 bg-gradient-to-br from-gray-50 to-gray-200 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className={`w-full h-full ${
                    project.fit === "contain"
                      ? "object-contain p-8 opacity-90 group-hover:opacity-100 group-hover:scale-105"
                      : "object-cover group-hover:scale-105"
                  } transition-all duration-500`}
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="text-xl font-bold text-gray-800">
                    {project.title}
                  </h4>
                  <div className="flex items-center space-x-1 flex-shrink-0 ml-3">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-600">
                      {project.stars}
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs font-medium bg-blue-50 text-blue-700 rounded-full border border-blue-100 group-hover:border-blue-200 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
});

export default Projects;