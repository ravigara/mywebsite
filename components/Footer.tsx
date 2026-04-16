import { portfolioData } from "@/data/portfolio";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-8 text-center text-neutral-500 border-t border-neutral-800/60 mt-auto">
      <p className="text-sm">
        &copy; {currentYear} {portfolioData.name}. All rights reserved.
      </p>
    </footer>
  );
}
