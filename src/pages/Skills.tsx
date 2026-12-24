import { memo } from "react";
import { categoryMeta, skillsExpertise } from "../data/SkillsNExpertise";
import { useInView } from "../hooks/useInView";

const LevelDots = memo(({ level }: { level: number }) => (
  <div
    className="flex items-center gap-1 flex-shrink-0"
    aria-label={`Proficiency ${level} of 5`}
  >
    {Array.from({ length: 5 }).map((_, i) => (
      <span
        key={i}
        className={`h-1.5 w-1.5 rounded-full transition-colors ${
          i < level ? "bg-gray-700" : "bg-gray-300"
        }`}
      />
    ))}
  </div>
));

const Skills = memo(() => {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          Technical Arsenal
        </h3>
        <p className="text-gray-600 text-lg">
          Technologies I love working with
        </p>
        {/* Category legend */}
        <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {Object.entries(categoryMeta).map(([key, meta]) => (
            <span
              key={key}
              className="flex items-center gap-2 text-sm text-gray-500"
            >
              <span className={`h-2.5 w-2.5 rounded-full ${meta.dot}`} />
              {meta.label}
            </span>
          ))}
        </div>
      </div>

      <div
        ref={ref}
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto ${
          inView ? "is-visible" : ""
        }`}
      >
        {skillsExpertise.map((skill, index) => (
          <div
            key={skill.name}
            className="group bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-gray-200 hover:-translate-y-0.5 transition-all duration-300"
          >
            <div className="flex justify-between items-center gap-3 mb-3">
              <h4 className="font-semibold text-gray-800 leading-snug">{skill.name}</h4>
              <LevelDots level={skill.level} />
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
              <div
                className={`skill-fill h-2 rounded-full bg-gradient-to-r ${skill.gradient}`}
                style={{
                  ["--skill-width" as string]: `${skill.level * 20}%`,
                  transitionDelay: `${index * 60}ms`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
});

export default Skills;