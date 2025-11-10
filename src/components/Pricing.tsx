import React from 'react';

interface PricingCardProps {
  title: string;
  price: string;
  features: string[];
  isPopular?: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({ title, price, features, isPopular = false }) => {
  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl relative ${isPopular ? 'border-2 border-[#1E90FF]' : ''}`}>
      {isPopular && (
        <div className="absolute top-0 right-0 bg-[#1E90FF] text-white px-4 py-1 rounded-bl-lg rounded-tr-lg font-medium">
          Best Value
        </div>
      )}
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <div className="mb-4">
        <span className="text-3xl font-bold">₹{price}</span>
      </div>
      <ul className="mb-6 space-y-2">
        {features.map((feature: string, index: number) => (
          <li key={index} className="flex items-start">
            <svg className="h-5 w-5 text-[#32CD32] mr-2 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>
      <a 
        href="#contact" 
        className={`block text-center py-2 px-4 rounded-lg font-medium transition-colors duration-300 ${
          isPopular 
            ? 'bg-[#1E90FF] hover:bg-blue-600 text-white' 
            : 'bg-white border border-[#1E90FF] text-[#1E90FF] hover:bg-blue-50'
        }`}
      >
        Get Started
      </a>
    </div>
  );
};

const Pricing: React.FC = () => {
  const pricingOptions = [
    {
      title: "Resume",
      price: "149",
      features: [
        "Professional resume writing",
        "ATS-friendly format",
        "Industry-specific keywords",
        "2 revisions included",
        "Delivery within 3 days"
      ]
    },
    {
      title: "Cover Letter",
      price: "99",
      features: [
        "Customized cover letter",
        "Matching style with resume",
        "Compelling introduction",
        "1 revision included",
        "Delivery within 2 days"
      ]
    },
    {
      title: "Resume + Cover Letter",
      price: "199",
      features: [
        "Professional resume",
        "Matching cover letter",
        "ATS-friendly formats",
        "2 revisions included",
        "Delivery within 3 days"
      ],
      isPopular: true
    },
    {
      title: "LinkedIn Optimization",
      price: "199",
      features: [
        "Profile headline & summary",
        "Experience optimization",
        "Skills & endorsements",
        "1 revision included",
        "Delivery within 3 days"
      ]
    },
    {
      title: "Portfolio",
      price: "349",
      features: [
        "Professional portfolio design",
        "Project showcasing",
        "Visual optimization",
        "2 revisions included",
        "Delivery within 5 days"
      ]
    },
    {
      title: "Complete Package",
      price: "599",
      features: [
        "Professional resume",
        "Custom cover letter",
        "LinkedIn optimization",
        "Portfolio creation",
        "3 revisions included",
        "Priority delivery"
      ]
    }
  ];

  return (
    <section id="pricing" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Affordable Pricing</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Invest in your professional future with our competitive pricing options.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pricingOptions.map((option, index) => (
            <PricingCard 
              key={index}
              title={option.title}
              price={option.price}
              features={option.features}
              isPopular={option.isPopular}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
