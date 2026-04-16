import SectionWrapper from "./SectionWrapper";
import { portfolioData } from "@/data/portfolio";
import { Cloud, Network, Code, Wrench } from "lucide-react";

const skillCategories = [
  { key: "cloud", label: "Cloud", icon: Cloud },
  { key: "networking", label: "Networking", icon: Network },
  { key: "programming", label: "Programming", icon: Code },
  { key: "tools", label: "Tools", icon: Wrench },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-neutral-50 flex items-center justify-between">
          <span>Technical Skills</span>
          <span className="h-[2px] flex-grow ml-8 bg-gradient-to-r from-neutral-800 to-transparent"></span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon;
            const items = portfolioData.skills[category.key as keyof typeof portfolioData.skills];
            
            return (
              <div key={category.key} className="bg-neutral-900/40 border border-neutral-800/60 rounded-3xl p-8 backdrop-blur-sm hover:border-neutral-700/50 transition-colors">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-blue-500/10 text-blue-500 p-3 rounded-xl">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-50">{category.label}</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 bg-neutral-950 border border-neutral-800 rounded-full text-sm font-medium text-neutral-300 pointer-events-none"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
