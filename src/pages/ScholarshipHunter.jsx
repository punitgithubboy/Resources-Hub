import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/use-auth';
import ResourceAuthModal from '../components/ResourceAuthModal';

function ScholarshipHunter() {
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
      name: "Maya R.",
      role: "Parent",
      text: "Found three full-tuition awards I'd have skipped. Worth $68k so far. This tracker changed everything for our family.",
      gradient: "from-[#16a34a] to-emerald-500"
    },
    {
      name: "James T.",
      role: "High School Senior",
      text: "I was applying to everything. This tracker helped me focus on high-ROI scholarships. Saved 20+ hours and won $15k more.",
      gradient: "from-green-500 to-teal-500"
    },
    {
      name: "Lisa K.",
      role: "College Counselor",
      text: "I recommend this to all my students now. The ROI calculator is a game-changer for prioritizing applications.",
      gradient: "from-emerald-500 to-cyan-500"
    },
    {
      name: "Robert M.",
      role: "Parent",
      text: "My daughter won $42k using this system. The effort scores helped us avoid time-wasters and focus on winnable awards.",
      gradient: "from-teal-500 to-green-500"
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
      // Open the Google Sheets scholarship tracker
      window.open('https://docs.google.com/spreadsheets/d/1NOBFmdgaPpckUl2NrvMzRZq1uhAKTjnUf5Xv2naezok/edit?gid=1114666609#gid=1114666609', '_blank');

      setSubmitMessage({
        type: 'success',
        text: 'Success! Your scholarship tracker is opening in a new tab.'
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
                <div className="flex items-center gap-2 sm:gap-4 text-[#16a34a]">
                  <div className="w-6 h-6 shrink-0">
                    <img src="/orbit-logo-black.svg" alt="Orbit" className="w-full h-full" />
                  </div>
                  <h2 className="text-[#111418] text-base sm:text-lg font-bold leading-tight tracking-[-0.015em]">Scholarship ROI Tracker</h2>
                </div>
                <a
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-3 sm:px-4 bg-[#16a34a] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#16a34a]/90 transition-colors shrink-0 ml-2"
                  href="#download-form"
                >
                  <span className="truncate sm:hidden">Get Tracker</span>
                  <span className="truncate hidden sm:block">Get Free Tracker + List</span>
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
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16a34a]/10 text-[#16a34a] text-sm font-semibold">
                      <span className="material-symbols-outlined text-base">table_chart</span>
                      <span>Smart Scholarship Tracker</span>
                    </div>

                    <div className="flex flex-col gap-3 text-center">
                      <h1 className="text-[#111418] text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">
                        Stop Applying to 100 Scholarships Blindly.
                        <br />
                        Track ROI & Win More with Less Work.
                      </h1>
                      <h2 className="text-[#617589] text-base font-normal leading-normal sm:text-lg max-w-3xl mx-auto">
                        Google Sheets system + 50 vetted scholarships with real win rates and effort scores.
                      </h2>
                    </div>

                    <a
                      className="flex w-full sm:w-auto max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#16a34a] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#16a34a]/90 transition-colors"
                      href="#download-form"
                    >
                      <span className="truncate">Get Free Tracker + List</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Problem Statement */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4 max-w-3xl mx-auto">
                  <p className="text-[#617589] text-lg leading-relaxed">
                    Spending hours on $500 awards while missing $10k ones.
                  </p>
                </div>
              </section>

              {/* Value Proposition Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">What You'll Get</h2>
                  <p className="mt-4 text-lg text-[#617589]">Everything you need to maximize your scholarship ROI.</p>
                </div>
                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 px-4">
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#16a34a]/10 text-[#16a34a] mb-4">
                      <span className="material-symbols-outlined">table_chart</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Tracks Time Spent vs. Award Size</h3>
                    <p className="mt-2 text-sm text-[#617589]">See exactly which scholarships are worth your time.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#16a34a]/10 text-[#16a34a] mb-4">
                      <span className="material-symbols-outlined">monetization_on</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">50 Pre-Loaded Scholarships</h3>
                    <p className="mt-2 text-sm text-[#617589]">With avg. award & difficulty ratings included.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#16a34a]/10 text-[#16a34a] mb-4">
                      <span className="material-symbols-outlined">analytics</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Built-in ROI Calculator</h3>
                    <p className="mt-2 text-sm text-[#617589]">Automatically calculates dollars per hour spent.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#16a34a]/10 text-[#16a34a] mb-4">
                      <span className="material-symbols-outlined">content_copy</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Instant Duplicate to Google Drive</h3>
                    <p className="mt-2 text-sm text-[#617589]">Make unlimited copies for multiple students.</p>
                  </div>
                </div>
              </section>

              {/* Social Proof Section */}
              <section className="py-10 sm:py-16">
                <div className="px-4">
                  <h4 className="text-[#617589] text-sm font-bold leading-normal tracking-[0.015em] py-2 text-center">
                    Used by 1,800+ families • Average user wins $4,200+ more
                  </h4>
                </div>
              </section>

              {/* Testimonial Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">What Families Are Saying</h2>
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
                        className={`w-2 h-2 rounded-full transition-all ${index === currentTestimonial ? 'bg-[#16a34a] w-8' : 'bg-gray-300'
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
                      Drop Your Email for Instant Access
                    </h2>
                    <p className="mt-4 text-lg text-[#617589]">
                      No spam ever. Get your tracker in seconds.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <label className="sr-only" htmlFor="first-name">First Name</label>
                          <input
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#16a34a] focus:border-[#16a34a] outline-none"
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
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#16a34a] focus:border-[#16a34a] outline-none"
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
                        className="flex items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#16a34a] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#16a34a]/90 transition-colors disabled:opacity-50"
                        type="submit"
                        disabled={isSubmitting}
                      >
                        <span className="truncate">
                          {isSubmitting ? 'Sending...' : 'Get My Free Tracker'}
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
                      question: "What is the best scholarship tracker spreadsheet for 2025?",
                      answer: "This Google Sheets ROI tracker with built-in calculator and 50 pre-vetted high-value awards — already used by 1,800+ families to win thousands extra."
                    },
                    {
                      question: "Are the 50 scholarships actually high-value?",
                      answer: "Yes — hand-curated list averages $8,400 per award, updated December 2025, with real deadlines, effort scores, and historical win rates."
                    },
                    {
                      question: "Does it calculate ROI automatically?",
                      answer: "Enter hours spent and award amount; the sheet instantly shows dollars-per-hour and ranks every scholarship by true return on your time."
                    },
                    {
                      question: "Can multiple students use the same sheet?",
                      answer: "Just make a copy in seconds — perfect for siblings, entire caseloads, or counselors managing hundreds of students at once."
                    },
                    {
                      question: "Is the template really free?",
                      answer: "100% free forever — you get the full Google Sheets template plus the 50-scholarship database the moment you click. No spam, no upsell."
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
                        <span className={`material-symbols-outlined text-[#16a34a] transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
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
                <p className="text-sm text-[#617589]">© 2024 Scholarship ROI Tracker. All rights reserved.</p>
                <div className="flex gap-6 text-[#617589]">
                  <a className="hover:text-[#16a34a] transition-colors" href="#">Privacy Policy</a>
                  <a className="hover:text-[#16a34a] transition-colors" href="#">Terms of Service</a>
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

export default ScholarshipHunter;
