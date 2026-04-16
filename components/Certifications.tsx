import SectionWrapper from "./SectionWrapper";
import { portfolioData } from "@/data/portfolio";
import { Award, CheckCircle2 } from "lucide-react";

export default function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-neutral-50 flex items-center justify-between">
          <span className="h-[2px] flex-grow mr-8 bg-gradient-to-l from-neutral-800 to-transparent"></span>
          <span>Certifications</span>
        </h2>
        
        <div className="flex flex-col gap-4">
          {portfolioData.certifications.map((cert, index) => (
            <div 
              key={index}
              className="bg-neutral-900/50 border border-neutral-800/80 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-neutral-700 hover:bg-neutral-800/40 transition-colors"
            >
              <div className="flex items-center gap-6">
                <div className="bg-blue-500/10 text-blue-500 p-4 rounded-full flex-shrink-0">
                  <Award size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-neutral-50">{cert.name}</h3>
                  <p className="text-neutral-400 mt-1">{cert.issuer}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2 self-start md:self-center px-4 py-2 bg-green-500/10 text-green-500 rounded-full text-sm font-medium border border-green-500/20">
                <CheckCircle2 size={16} />
                {cert.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
