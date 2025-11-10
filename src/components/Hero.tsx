import { FC } from 'react';

const Hero: FC = () => {
  return (
    <section id="home" className="pt-24 pb-12 bg-blue-50"> {/* Changed background to solid light blue */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Professional <span className="text-[#1E90FF]">Resume</span> & <span className="text-[#FF7F50]">Portfolio</span> Services
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Stand out from the crowd with expertly crafted resumes, portfolios, cover letters, and LinkedIn profiles.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#services" 
                className="bg-[#1E90FF] hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Explore Services
              </a>
              <a 
                href="#portfolio" 
                className="bg-white hover:bg-gray-100 text-[#1E90FF] border border-[#1E90FF] font-bold py-3 px-6 rounded-lg transition-all duration-300 shadow-md hover:shadow-lg"
              >
                View Portfolio
              </a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center items-center"> {/* Centered the image container */}
            {/* Removed decorative circles and placeholder illustration */}
            <img 
              src="/images/hero_illustration.png" 
              alt="Resume and Portfolio Services Illustration" 
              className="max-w-full h-auto rounded-lg shadow-lg" /* Added styling for the new image */
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
