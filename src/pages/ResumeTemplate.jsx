import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/use-auth';
import ResourceAuthModal from '../components/ResourceAuthModal';

function ResumeTemplate() {
  const { isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);

  const testimonials = [
    {
      name: "Sarah L.",
      role: "Senior Product Manager",
      text: "I was stuck in a job I hated. After using this template, I got three interviews in two weeks, and landed a Senior PM role at Microsoft. It completely changed my life.",
      gradient: "from-[#dc2626] to-red-500"
    },
    {
      name: "Kevin M.",
      role: "Software Engineer",
      text: "My resume was getting zero responses. This template helped me land interviews at Google, Amazon, and Meta. The ATS optimization really works!",
      gradient: "from-red-500 to-rose-500"
    },
    {
      name: "Jessica T.",
      role: "Marketing Director",
      text: "I've hired hundreds of people. This template is exactly what I look for in a resume. Clean, professional, and easy to scan.",
      gradient: "from-rose-500 to-pink-500"
    },
    {
      name: "Daniel R.",
      role: "Data Analyst",
      text: "Went from 2% response rate to 40% after switching to this template. The difference was night and day.",
      gradient: "from-pink-500 to-red-500"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const executeDownload = async () => {
    setIsSubmitting(true);

    try {
      // Open the Google Docs resume template
      window.open('https://docs.google.com/document/d/1_G7oU2M4h5ozjX8_1OcS-VOGvr0II2iWq-GTvhkPiKs/edit?usp=sharing', '_blank');

      setSubmitMessage({
        type: 'success',
        text: 'Success! Your resume template is opening in a new tab.'
      });
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: 'Something went wrong. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitMessage({ type: '', text: '' });
      }, 3000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    await executeDownload();
  };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-[#111418]">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex h-full grow flex-col">
          {/* TopNavBar */}
          <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-sm">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 px-4 sm:px-10 py-3">
                <div className="flex items-center gap-4 text-[#dc2626]">
                  <div className="w-6 h-6">
                    <img src="/orbit-logo-black.svg" alt="Orbit" className="w-full h-full" />
                  </div>
                  <h2 className="text-[#111418] text-lg font-bold leading-tight tracking-[-0.015em]">Resume Template</h2>
                </div>
                <a
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#dc2626] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#dc2626]/90 transition-colors"
                  href="#download-form"
                >
                  <span className="truncate">Download Now</span>
                </a>
              </div>
            </div>
          </header>

          <main className="flex flex-1 justify-center py-5 sm:py-10">
            <div className="flex flex-col max-w-5xl flex-1 px-4 sm:px-0">
              {/* Hero Section with Badge */}
              <section className="py-10 sm:py-16">
                <div className="flex flex-col gap-8 px-4">
                  <div className="flex flex-col gap-6 items-center text-center max-w-4xl mx-auto">
                    {/* Featured Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#dc2626]/10 text-[#dc2626] text-sm font-semibold">
                      <span className="material-symbols-outlined text-base">description</span>
                      <span>Harvard-Proven Template</span>
                    </div>

                    <div className="flex flex-col gap-3 text-center">
                      <h1 className="text-[#111418] text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">
                        The Resume That Ends the Silence.
                      </h1>
                      <h2 className="text-[#617589] text-base font-normal leading-normal sm:text-lg max-w-3xl mx-auto">
                        Stop guessing. Start interviewing.
                        <br />
                        Download the resume template that turns applications into offers from the world's top companies.
                      </h2>
                    </div>

                    <a
                      className="flex w-full sm:w-auto max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#dc2626] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#dc2626]/90 transition-colors"
                      href="#download-form"
                    >
                      <span className="truncate">Download for Free</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Problem Statement */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4 max-w-3xl mx-auto">
                  <h2 className="text-[#111418] text-2xl font-bold mb-4">Does Your Resume Disappear Into a Black Hole?</h2>
                  <p className="text-[#617589] text-lg leading-relaxed">
                    75% of resumes are instantly rejected by automated systems (ATS).
                    <br />
                    It's not you. It's your format.
                  </p>
                </div>
              </section>

              {/* Value Proposition Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">The Template That Opens Doors</h2>
                  <p className="mt-4 text-lg text-[#617589]">Engineered to make an impact in seconds.</p>
                </div>
                <div className="mt-12 grid gap-8 sm:grid-cols-3 px-4">
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#dc2626]/10 text-[#dc2626] mb-4">
                      <span className="material-symbols-outlined">school</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Harvard-Approved Framework</h3>
                    <p className="mt-2 text-sm text-[#617589]">Based on principles of clarity and impact taught at top universities.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#dc2626]/10 text-[#dc2626] mb-4">
                      <span className="material-symbols-outlined">check_circle</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Flawless ATS Navigation</h3>
                    <p className="mt-2 text-sm text-[#617589]">A clean structure designed to sail through automated screening software.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#dc2626]/10 text-[#dc2626] mb-4">
                      <span className="material-symbols-outlined">visibility</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Recruiter-Endorsed Design</h3>
                    <p className="mt-2 text-sm text-[#617589]">Highlights your achievements in the 6 seconds a recruiter gives your resume.</p>
                  </div>
                </div>
              </section>

              {/* Testimonial Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Real Results</h2>
                </div>
                <div className="mt-12 max-w-2xl mx-auto px-4 relative">
                  <div className="relative overflow-hidden">
                    {testimonials.map((testimonial, index) => (
                      <div
                        key={index}
                        className={`transition-all duration-500 ease-in-out ${index === currentTestimonial
                          ? 'opacity-100 translate-x-0'
                          : 'opacity-0 absolute top-0 left-0 w-full translate-x-full'
                          }`}
                      >
                        <div className="flex flex-col gap-4 bg-white p-6 rounded-xl border border-gray-200">
                          <div className="flex items-center gap-3">
                            <div className={`bg-gradient-to-br ${testimonial.gradient} rounded-full w-10 h-10`}></div>
                            <div className="flex-1">
                              <p className="text-[#111418] text-base font-medium leading-normal">{testimonial.name}</p>
                              <p className="text-[#617589] text-sm font-normal leading-normal">{testimonial.role}</p>
                            </div>
                          </div>
                          <div className="flex gap-0.5 text-yellow-500">
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                            <span className="material-symbols-outlined">star</span>
                          </div>
                          <p className="text-[#111418] text-base font-normal leading-normal">
                            "{testimonial.text}"
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Dots indicator */}
                  <div className="flex justify-center gap-2 mt-6">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentTestimonial(index)}
                        className={`w-2 h-2 rounded-full transition-all ${index === currentTestimonial ? 'bg-[#dc2626] w-8' : 'bg-gray-300'
                          }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </section>

              {/* Lead Capture Form Section */}
              <section className="py-10 sm:py-16" id="download-form">
                <div className="bg-white p-8 sm:p-12 rounded-xl border border-gray-200">
                  <div className="max-w-xl mx-auto text-center">
                    <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                      Take the First Step. Right Now.
                    </h2>
                    <p className="mt-4 text-lg text-[#617589]">
                      Enter your email. Get the template. Land the interview.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <label className="sr-only" htmlFor="first-name">First Name</label>
                          <input
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#dc2626] focus:border-[#dc2626] outline-none"
                            id="first-name"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleInputChange}
                            placeholder="First Name"
                            type="text"
                            required
                          />
                        </div>
                        <div className="flex-1">
                          <label className="sr-only" htmlFor="email-address">Email address</label>
                          <input
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#dc2626] focus:border-[#dc2626] outline-none"
                            id="email-address"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="Enter your email"
                            type="email"
                            required
                          />
                        </div>
                      </div>
                      <button
                        className="flex items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#dc2626] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#dc2626]/90 transition-colors disabled:opacity-50"
                        type="submit"
                        disabled={isSubmitting}
                      >
                        <span className="truncate">
                          {isSubmitting ? 'Sending...' : 'Send Me the Template'}
                        </span>
                      </button>
                    </form>

                    {submitMessage.text && (
                      <div className={`mt-4 p-4 rounded-lg text-sm ${submitMessage.type === 'success'
                        ? 'bg-green-50 text-green-800 border border-green-200'
                        : 'bg-red-50 text-red-800 border border-red-200'
                        }`}>
                        {submitMessage.text}
                      </div>
                    )}

                    <p className="mt-4 text-xs text-[#617589]">
                      No spam, ever. Unsubscribe at any time.
                    </p>
                  </div>
                </div>
              </section>

              {/* FAQ Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4 mb-12">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Frequently Asked Questions</h2>
                </div>
                <div className="max-w-3xl mx-auto px-4 space-y-4">
                  {[
                    {
                      question: "Is this template really free?",
                      answer: "Yes, for a limited time. We're offering free downloads to gather feedback before launching it as a paid product."
                    },
                    {
                      question: "What format is the template in?",
                      answer: "The template is provided in both Microsoft Word (.docx) and Google Docs formats for easy editing on any platform."
                    },
                    {
                      question: "Will this work for my industry?",
                      answer: "Absolutely. The template's principles of clarity, impact, and scannability are universal across tech, finance, marketing, healthcare, and more."
                    },
                    {
                      question: "What if I need help tailoring it?",
                      answer: "You'll receive a concise guide with best practices and tips for customizing each section to tell your unique professional story."
                    },
                    {
                      question: "Does it really pass ATS systems?",
                      answer: "Yes! The template is specifically designed with ATS-friendly formatting, clean structure, and proper keyword placement to maximize your chances."
                    }
                  ].map((faq, index) => (
                    <div key={index} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                        className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                      >
                        <h3 className="text-lg font-bold text-[#111418] pr-4">
                          {faq.question}
                        </h3>
                        <span className={`material-symbols-outlined text-[#dc2626] transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
                          expand_more
                        </span>
                      </button>
                      <div className={`overflow-hidden transition-all duration-300 ${openFaq === index ? 'max-h-96' : 'max-h-0'}`}>
                        <p className="px-6 pb-6 text-[#617589]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-white border-t border-gray-200">
            <div className="max-w-5xl mx-auto py-8 px-4 sm:px-10">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <p className="text-sm text-[#617589]">© 2024 Orbit AI. All rights reserved.</p>
                <div className="flex gap-6 text-[#617589]">
                  <a className="hover:text-[#dc2626] transition-colors" href="#">Privacy Policy</a>
                  <a className="hover:text-[#dc2626] transition-colors" href="#">Terms of Service</a>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Material Symbols Icons */}
      <style>{`
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
      `}</style>

      <ResourceAuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          setShowAuthModal(false);
          executeDownload();
        }}
        initialEmail={formData.email}
        initialName={formData.firstName}
      />
    </div>
  );
}

export default ResumeTemplate;
