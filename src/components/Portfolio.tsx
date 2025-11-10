import { FC } from 'react';

interface PortfolioItemProps {
  title: string;
  category: string;
  image: string;
  pdfUrl?: string;
}

const PortfolioItem: FC<PortfolioItemProps> = ({ title, category, image, pdfUrl }) => {
  return (
    <div className="overflow-hidden rounded-xl shadow-lg hover-card">
      <div className="relative h-64">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
          <span className="text-sm text-white/80 mb-1">{category}</span>
          <h3 className="text-xl font-bold text-white">{title}</h3>
          {pdfUrl && (
            <a 
              href={pdfUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-3 inline-block bg-white/90 hover:bg-white text-blue-600 text-sm font-semibold py-1 px-3 rounded transition-all duration-200"
            >
              View Sample
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

const Portfolio: FC = () => {
  // Updated portfolio items with real resume samples
  const portfolioItems = [
    {
      title: "Senior Software Engineer Resume",
      category: "Resume",
      image: "https://source.unsplash.com/random/600x400/?software,code",
      pdfUrl: "/resumes/english_resume_software_engineer.pdf"
    },
    {
      title: "Fresh Graduate Resume",
      category: "Resume",
      image: "https://source.unsplash.com/random/600x400/?graduate,university",
      pdfUrl: "/resumes/english_resume_fresher.pdf"
    },
    {
      title: "Marketing Director Resume",
      category: "Resume",
      image: "https://source.unsplash.com/random/600x400/?marketing,business",
      pdfUrl: "/resumes/english_resume_marketing_director.pdf"
    },
    {
      title: "Graphic Designer Resume",
      category: "Resume",
      image: "https://source.unsplash.com/random/600x400/?design,creative",
      pdfUrl: "/resumes/english_resume_graphic_designer.pdf"
    },
    {
      title: "Financial Analyst Resume",
      category: "Resume",
      image: "https://source.unsplash.com/random/600x400/?finance,analysis",
      pdfUrl: "/resumes/english_resume_financial_analyst.pdf"
    },
    {
      title: "Professional Cover Letter",
      category: "Cover Letter",
      image: "https://source.unsplash.com/random/600x400/?letter,professional",
      pdfUrl: ""
    }
  ];

  return (
    <section id="portfolio" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse through our collection of professional resume samples that have helped professionals advance their careers.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <PortfolioItem 
              key={index}
              title={item.title}
              category={item.category}
              image={item.image}
              pdfUrl={item.pdfUrl}
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a 
            href="#contact" 
            className="inline-block bg-[#1E90FF] hover:bg-blue-600 text-white font-bold py-3 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
