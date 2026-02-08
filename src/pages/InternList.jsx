import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/use-auth';
import ResourceAuthModal from '../components/ResourceAuthModal';

function InternList() {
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
      name: "Alex P.",
      role: "High School Junior",
      text: "Got my dream internship at a tech startup using this list. The opportunities here aren't on any other site I checked.",
      gradient: "from-[#2563eb] to-blue-500"
    },
    {
      name: "Emma S.",
      role: "College Freshman",
      text: "Three interviews in the first week! These internships are actually achievable for high schoolers, not just college students.",
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      name: "Marcus T.",
      role: "High School Senior",
      text: "Landed a paid research position that made my college apps stand out. Worth way more than the time I spent applying.",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      name: "Sophia L.",
      role: "Parent",
      text: "My daughter found an amazing opportunity through this list. It's given her real-world experience colleges love to see.",
      gradient: "from-purple-500 to-blue-500"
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
      // Open the Google Sheets internship list
      window.open('https://docs.google.com/spreadsheets/d/11WEBULLLMoqdkNe2vSeYaGtBfT0aogr7KlektsUv9og/edit?gid=0#gid=0', '_blank');

      setSubmitMessage({
        type: 'success',
        text: 'Success! Your internship list is opening in a new tab.'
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
                <div className="flex items-center gap-4 text-[#2563eb]">
                  <div className="w-6 h-6">
                    <img src="/orbit-logo-black.svg" alt="Orbit" className="w-full h-full" />
                  </div>
                  <h2 className="text-[#111418] text-lg font-bold leading-tight tracking-[-0.015em]">Internship List</h2>
                </div>
                <a
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#2563eb] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#2563eb]/90 transition-colors"
                  href="#download-form"
                >
                  <span className="truncate">Get Free List</span>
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
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2563eb]/10 text-[#2563eb] text-sm font-semibold">
                      <span className="material-symbols-outlined text-base">work</span>
                      <span>50+ Curated Opportunities</span>
                    </div>

                    <div className="flex flex-col gap-3 text-center">
                      <h1 className="text-[#111418] text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">
                        Boost Your College Admission Chances.
                        <br />
                        Get Internships That Get You Noticed.
                      </h1>
                      <h2 className="text-[#617589] text-base font-normal leading-normal sm:text-lg max-w-3xl mx-auto">
                        Get a free, curated list of 50 impactful internships designed to make your college applications stand out and help you earn money.
                      </h2>
                    </div>

                    <a
                      className="flex w-full sm:w-auto max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#2563eb] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#2563eb]/90 transition-colors"
                      href="#download-form"
                    >
                      <span className="truncate">Get My Free Internship List</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Stats Section */}
              <section className="py-10 sm:py-16">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 px-4">
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <p className="text-[#2563eb] text-4xl font-black">+380%</p>
                    <p className="mt-2 text-sm text-[#617589]">Boost in Admission Chances</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <p className="text-[#2563eb] text-4xl font-black">4,000+</p>
                    <p className="mt-2 text-sm text-[#617589]">Successful Placements</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <p className="text-[#2563eb] text-4xl font-black">Ivy-League</p>
                    <p className="mt-2 text-sm text-[#617589]">Curated by Mentors</p>
                  </div>
                </div>
              </section>

              {/* Value Proposition Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">Why This List Matters</h2>
                  <p className="mt-4 text-lg text-[#617589]">An internship list that actually makes an impact.</p>
                </div>
                <div className="mt-12 grid gap-8 sm:grid-cols-3 px-4">
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#2563eb]/10 text-[#2563eb] mb-4">
                      <span className="material-symbols-outlined">verified</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Vetted Opportunities</h3>
                    <p className="mt-2 text-sm text-[#617589]">Every internship is reviewed for quality, safety, and relevance.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#2563eb]/10 text-[#2563eb] mb-4">
                      <span className="material-symbols-outlined">trending_up</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Skill-Building Focus</h3>
                    <p className="mt-2 text-sm text-[#617589]">Roles that help you develop in-demand skills for your future.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#2563eb]/10 text-[#2563eb] mb-4">
                      <span className="material-symbols-outlined">lock</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Exclusive Listings</h3>
                    <p className="mt-2 text-sm text-[#617589]">Access opportunities you won't find on public job boards.</p>
                  </div>
                </div>
              </section>

              {/* Testimonial Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">What Students Are Saying</h2>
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
                        className={`w-2 h-2 rounded-full transition-all ${index === currentTestimonial ? 'bg-[#2563eb] w-8' : 'bg-gray-300'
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
                      Your Future Starts Now
                    </h2>
                    <p className="mt-4 text-lg text-[#617589]">
                      Enter your email below to get your free list of 50 game-changing internships.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <label className="sr-only" htmlFor="first-name">First Name</label>
                          <input
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb] outline-none"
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
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb] outline-none"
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
                        className="flex items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#2563eb] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#2563eb]/90 transition-colors disabled:opacity-50"
                        type="submit"
                        disabled={isSubmitting}
                      >
                        <span className="truncate">
                          {isSubmitting ? 'Sending...' : 'Get My Free List Now'}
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
                      question: "Are these internships really for high school students?",
                      answer: "Yes! Every opportunity on this list is specifically vetted for high school students. No college degree required."
                    },
                    {
                      question: "Are any of these paid internships?",
                      answer: "Many are! The list includes both paid and unpaid opportunities, clearly marked so you can choose what works best for you."
                    },
                    {
                      question: "How often is the list updated?",
                      answer: "We update the list quarterly to ensure all opportunities are current and deadlines are accurate."
                    },
                    {
                      question: "Will these really help my college applications?",
                      answer: "Absolutely. Admissions officers love seeing real-world experience. These internships demonstrate initiative, skill development, and career exploration."
                    },
                    {
                      question: "Is this really free?",
                      answer: "100% free, no strings attached. We believe every student deserves access to great opportunities."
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
                        <span className={`material-symbols-outlined text-[#2563eb] transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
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
                  <a className="hover:text-[#2563eb] transition-colors" href="#">Privacy Policy</a>
                  <a className="hover:text-[#2563eb] transition-colors" href="#">Terms of Service</a>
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

export default InternList;
