import React from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  color: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon, color }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className={`w-16 h-16 rounded-full ${color} flex items-center justify-center mb-4`}>
        <span className="text-white text-2xl">{icon}</span>
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
      <a href="#contact" className="inline-block mt-4 text-[#1E90FF] font-medium hover:underline">
        Learn more →
      </a>
    </div>
  );
};

const Services: React.FC = () => {
  const services = [
    {
      title: "Resume Writing & Editing",
      description: "Professional resumes tailored to your industry that highlight your strengths and achievements.",
      icon: "📄",
      color: "bg-[#1E90FF]"
    },
    {
      title: "Portfolio Creation",
      description: "Showcase your work with a professionally designed portfolio that captures attention.",
      icon: "🎨",
      color: "bg-[#FF7F50]"
    },
    {
      title: "Cover Letter Services",
      description: "Compelling cover letters that complement your resume and make a strong first impression.",
      icon: "✉️",
      color: "bg-[#32CD32]"
    },
    {
      title: "LinkedIn Optimization",
      description: "Stand out on LinkedIn with a profile that attracts recruiters and showcases your expertise.",
      icon: "💼",
      color: "bg-purple-500"
    }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer professional services to help you stand out in today's competitive job market.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              title={service.title}
              description={service.description}
              icon={service.icon}
              color={service.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
