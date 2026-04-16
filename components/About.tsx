import SectionWrapper from "./SectionWrapper";
import { portfolioData } from "@/data/portfolio";

export default function About() {
  return (
    <SectionWrapper id="about">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 text-neutral-50 flex items-center gap-4">
          <span className="w-8 h-[1px] bg-blue-500 rounded-full" />
          About
          <span className="w-full max-w-[100px] sm:max-w-md h-[1px] bg-neutral-800 rounded-full" />
        </h2>
        <div className="bg-neutral-900/40 border border-neutral-800/60 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
          <p className="text-lg md:text-xl text-neutral-300 leading-relaxed font-light">
            {portfolioData.about.description}
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
