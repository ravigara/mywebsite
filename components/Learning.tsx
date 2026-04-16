import SectionWrapper from "./SectionWrapper";
import { portfolioData } from "@/data/portfolio";
import { MoveRight } from "lucide-react";

export default function Learning() {
  return (
    <SectionWrapper id="learning" className="bg-neutral-950/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-neutral-50 flex items-center gap-4">
          Learning Path
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {portfolioData.learning.map((item, index) => (
            <div 
              key={index} 
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 flex items-center gap-4 hover:border-neutral-700 hover:bg-neutral-800/80 transition-colors group"
            >
              <div className="text-blue-500 bg-blue-500/10 p-2 rounded-full">
                <MoveRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </div>
              <span className="text-neutral-200 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
