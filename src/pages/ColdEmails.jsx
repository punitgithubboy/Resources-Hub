import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/use-auth';
import ResourceAuthModal from '../components/ResourceAuthModal';

function ColdEmails() {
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
      name: "David L.",
      role: "Computer Science Major",
      text: "I used to spend hours drafting a single email. With these templates, I sent three in 15 minutes and got two positive replies the next day. A total game-changer!",
      gradient: "from-[#f97316] to-orange-500"
    },
    {
      name: "Rachel K.",
      role: "Biology Student",
      text: "Got a research position thanks to these templates! The professor actually complimented my email's professionalism.",
      gradient: "from-orange-500 to-amber-500"
    },
    {
      name: "Chris M.",
      role: "Engineering Student",
      text: "These templates taught me how to write professional emails. Now professors actually respond to me within 24 hours.",
      gradient: "from-amber-500 to-yellow-500"
    },
    {
      name: "Nina P.",
      role: "Pre-Med Student",
      text: "The follow-up templates are gold. I got three mentorship opportunities using the exact structure provided.",
      gradient: "from-yellow-500 to-orange-500"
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
      // Open the cold email templates
      window.open('https://tinyurl.com/ColdEmail2Profs', '_blank');

      setSubmitMessage({
        type: 'success',
        text: 'Success! Your cold email templates are opening in a new tab.'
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
              <div className="flex items-center justify-between border-b border-solid border-gray-200 px-4 sm:px-10 py-3">
                <div className="flex items-center gap-2 sm:gap-4 text-[#f97316]">
                  <div className="w-6 h-6 shrink-0">
                    <img src="/orbit-logo-black.svg" alt="Orbit" className="w-full h-full" />
                  </div>
                  <h2 className="text-[#111418] text-base sm:text-lg font-bold leading-tight tracking-[-0.015em]">Cold Email Templates</h2>
                </div>
                <a
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-3 sm:px-4 bg-[#f97316] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#f97316]/90 transition-colors shrink-0 ml-2"
                  href="#download-form"
                >
                  <span className="truncate sm:hidden">Download</span>
                  <span className="truncate hidden sm:block">Download Free Templates</span>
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
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#f97316]/10 text-[#f97316] text-sm font-semibold">
                      <span className="material-symbols-outlined text-base">mail</span>
                      <span>Scientifically-Structured Templates</span>
                    </div>

                    <div className="flex flex-col gap-3 text-center">
                      <h1 className="text-[#111418] text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">
                        Cold Emails Professors Actually Read.
                      </h1>
                      <h2 className="text-[#617589] text-base font-normal leading-normal sm:text-lg max-w-3xl mx-auto">
                        Go from agonizing over every word to sending confident, professional emails that build connections and open doors.
                      </h2>
                    </div>

                    <a
                      className="flex w-full sm:w-auto max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#f97316] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#f97316]/90 transition-colors"
                      href="#download-form"
                    >
                      <span className="truncate">Download Free Templates</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Stats Section */}
              <section className="py-10 sm:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 px-4">
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <p className="text-[#f97316] text-4xl font-black">4,000</p>
                    <p className="mt-2 text-sm text-[#617589]">Free Copies Available</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <p className="text-[#f97316] text-4xl font-black">500+</p>
                    <p className="mt-2 text-sm text-[#617589]">Students Helped</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <p className="text-[#f97316] text-4xl font-black">85%</p>
                    <p className="mt-2 text-sm text-[#617589]">Faster Replies</p>
                  </div>
                </div>
              </section>

              {/* Value Proposition Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">The Solution: Templates Designed for Success</h2>
                  <p className="mt-4 text-lg text-[#617589]">Stop guessing and start communicating effectively.</p>
                </div>
                <div className="mt-12 grid gap-8 sm:grid-cols-3 px-4">
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#f97316]/10 text-[#f97316] mb-4">
                      <span className="material-symbols-outlined">description</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">10 Unique Templates</h3>
                    <p className="mt-2 text-sm text-[#617589]">Covering everything from introductions and follow-ups to asking for recommendations.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#f97316]/10 text-[#f97316] mb-4">
                      <span className="material-symbols-outlined">science</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Scientifically Structured</h3>
                    <p className="mt-2 text-sm text-[#617589]">Each template follows a proven formula that respects a professor's time.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#f97316]/10 text-[#f97316] mb-4">
                      <span className="material-symbols-outlined">schedule</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Tone & Timing Guidance</h3>
                    <p className="mt-2 text-sm text-[#617589]">Learn the subtle art of professional communication.</p>
                  </div>
                </div>
              </section>

              {/* Testimonial Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Real Stories, Real Results</h2>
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
                        className={`w-2 h-2 rounded-full transition-all ${index === currentTestimonial ? 'bg-[#f97316] w-8' : 'bg-gray-300'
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
                      Don't Miss Out!
                    </h2>
                    <p className="mt-4 text-lg text-[#617589]">
                      Join over 500 students who are already building better connections.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <label className="sr-only" htmlFor="first-name">First Name</label>
                          <input
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#f97316] focus:border-[#f97316] outline-none"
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
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#f97316] focus:border-[#f97316] outline-none"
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
                        className="flex items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#f97316] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#f97316]/90 transition-colors disabled:opacity-50"
                        type="submit"
                        disabled={isSubmitting}
                      >
                        <span className="truncate">
                          {isSubmitting ? 'Sending...' : 'Get My Free Templates'}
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
                      question: "Are these templates really free?",
                      answer: "Yes! All 10 templates are completely free. No credit card required, no hidden fees."
                    },
                    {
                      question: "What formats do the templates come in?",
                      answer: "You'll receive the templates in both PDF and editable Word document formats for your convenience."
                    },
                    {
                      question: "Can I customize the templates?",
                      answer: "Absolutely! The templates are designed to be customized with your personal information and specific situation."
                    },
                    {
                      question: "Will professors actually respond to these?",
                      answer: "Our templates follow proven communication principles that respect professors' time and increase response rates by 85%."
                    },
                    {
                      question: "Do these work for any field of study?",
                      answer: "Yes! The templates are versatile and work across all academic disciplines from STEM to humanities."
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
                        <span className={`material-symbols-outlined text-[#f97316] transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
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
                  <a className="hover:text-[#f97316] transition-colors" href="#">Privacy Policy</a>
                  <a className="hover:text-[#f97316] transition-colors" href="#">Terms of Service</a>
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

export default ColdEmails;
