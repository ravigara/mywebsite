import SectionWrapper from "./SectionWrapper";
import { portfolioData } from "@/data/portfolio";
import { Briefcase } from "lucide-react";

export default function CurrentRole() {
  return (
    <SectionWrapper id="role">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="md:w-1/3 pt-4">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-50 flex items-center gap-4 mb-2">
              <Briefcase className="text-blue-500" size={32} />
              Role
            </h2>
            <p className="text-neutral-500">What I am currently pursuing</p>
          </div>
          
          <div className="md:w-2/3">
            <div className="bg-gradient-to-br from-neutral-900 to-neutral-950 border border-neutral-800 rounded-3xl p-8 md:p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl -mt-20 -mr-20 transition-all duration-700 group-hover:bg-blue-500/10"></div>
              <h3 className="text-2xl mb-4 font-semibold text-neutral-50 relative z-10">{portfolioData.currentRole.role}</h3>
              <p className="text-lg text-neutral-300 leading-relaxed font-light relative z-10">
                {portfolioData.currentRole.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
