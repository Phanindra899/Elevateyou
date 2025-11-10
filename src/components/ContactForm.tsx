import { FC } from 'react';

// Note: The previous state management and onSubmit handler have been removed
// as Formspree will handle the submission directly.

const ContactForm: FC = () => {

  // Updated with the user's actual Formspree endpoint
  const formspreeEndpoint = "https://formspree.io/f/mvgrogbo"; 

  return (
    <section id="contact" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Get In Touch</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to elevate your professional presence? Fill out the form below or email us directly.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="bg-gray-50 p-8 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold mb-6">Contact Form</h3>
            {/* Updated form tag to point to Formspree */}
            <form action={formspreeEndpoint} method="POST" encType="multipart/form-data">
              <div className="mb-4">
                <label htmlFor="name" className="block text-gray-700 font-medium mb-2">Your Name</label>
                <input
                  type="text"
                  id="name"
                  name="name" // Ensure name attribute is set for Formspree
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="_replyto" // Use _replyto for Formspree to set the reply-to address
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="service" className="block text-gray-700 font-medium mb-2">Service Needed</label>
                <select
                  id="service"
                  name="service" // Ensure name attribute is set
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
                  required
                  defaultValue=""
                >
                  <option value="" disabled>Select a service</option>
                  <option value="resume">Resume (₹149)</option>
                  <option value="cover-letter">Cover Letter (₹99)</option>
                  <option value="resume-cover">Resume + Cover Letter (₹199)</option>
                  <option value="linkedin">LinkedIn Optimization (₹199)</option>
                  <option value="portfolio">Portfolio (₹349)</option>
                  <option value="complete">Complete Package (₹599)</option>
                </select>
              </div>
              
              <div className="mb-4">
                <label htmlFor="message" className="block text-gray-700 font-medium mb-2">Your Message</label>
                <textarea
                  id="message"
                  name="message" // Ensure name attribute is set
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
                  required
                ></textarea>
              </div>
              
              <div className="mb-6">
                <label htmlFor="file" className="block text-gray-700 font-medium mb-2">Upload Existing Document (Optional)</label>
                <input
                  type="file"
                  id="file"
                  name="attachment" // Ensure name attribute is set for file uploads
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E90FF]"
                />
                <p className="text-sm text-gray-500 mt-1">Upload your current resume or portfolio for review. (Note: File uploads require a paid Formspree plan).</p>
              </div>
              
              {/* Optional: Add a hidden field for Formspree subject line */}
              <input type="hidden" name="_subject" value="New ELEVATEYOU Contact Form Submission!" />

              <button
                type="submit"
                className="w-full bg-[#1E90FF] hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Submit Request
              </button>
            </form>
          </div>
          
          {/* Contact Info and How It Works sections remain the same */}
          <div>
            <div className="bg-[#1E90FF] text-white p-8 rounded-xl shadow-md mb-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <svg className="h-6 w-6 mr-3 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <p className="font-medium">Email Us</p>
                    <a href="mailto:contact@elevateyou.com" className="hover:underline">contact@elevateyou.com</a> 
                  </div>
                </div>
                
                <div className="flex items-start">
                  <svg className="h-6 w-6 mr-3 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p className="font-medium">Response Time</p>
                    <p>Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-bold mb-6">How It Works</h3>
              <ol className="space-y-6">
                <li className="flex">
                  <div className="bg-[#FF7F50] text-white rounded-full h-8 w-8 flex items-center justify-center mr-4 flex-shrink-0">1</div>
                  <div>
                    <h4 className="font-bold text-lg">Submit Your Request</h4>
                    <p className="text-gray-600">Fill out the form with your details and requirements.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <div className="bg-[#FF7F50] text-white rounded-full h-8 w-8 flex items-center justify-center mr-4 flex-shrink-0">2</div>
                  <div>
                    <h4 className="font-bold text-lg">Receive a Confirmation</h4>
                    <p className="text-gray-600">We'll contact you to discuss your specific needs.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <div className="bg-[#FF7F50] text-white rounded-full h-8 w-8 flex items-center justify-center mr-4 flex-shrink-0">3</div>
                  <div>
                    <h4 className="font-bold text-lg">Review Your Draft</h4>
                    <p className="text-gray-600">Receive your first draft and request revisions if needed.</p>
                  </div>
                </li>
                
                <li className="flex">
                  <div className="bg-[#FF7F50] text-white rounded-full h-8 w-8 flex items-center justify-center mr-4 flex-shrink-0">4</div>
                  <div>
                    <h4 className="font-bold text-lg">Get Your Final Product</h4>
                    <p className="text-gray-600">Receive your polished, professional documents.</p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
