import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/use-auth';
import ResourceAuthModal from '../components/ResourceAuthModal';

function AIPrompts() {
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
      name: "Lauren K.",
      role: "High School Counselor, Texas",
      text: "I went from working weekends to leaving at 4 pm. These prompts are pure gold.",
      gradient: "from-[#137fec] to-purple-500"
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
    setSubmitMessage({ type: '', text: 'Starting download...' }); // Feedback

    try {
      // Fetch the PDF file
      const response = await fetch('/school-counselor-ai-prompts.pdf');
      if (!response.ok) throw new Error('File not found');

      const blob = await response.blob();

      // Create a download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'school-counselor-ai-prompts.pdf';
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      setSubmitMessage({
        type: 'success',
        text: 'Success! Your download should start automatically.'
      });
    } catch (error) {
      console.error(error);
      setSubmitMessage({
        type: 'error',
        text: 'Download failed. Please try again.'
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        // Only clear form if we want to reset
        // setFormData({ firstName: '', email: '' }); 
        setSubmitMessage({ type: '', text: '' });
      }, 5000);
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
                <div className="flex items-center gap-2 sm:gap-4 text-[#137fec]">
                  <div className="w-6 h-6 shrink-0">
                    <img src="/orbit-logo-black.svg" alt="Orbit" className="w-full h-full" />
                  </div>
                  <h2 className="text-[#111418] text-base sm:text-lg font-bold leading-tight tracking-[-0.015em]">AI Prompts</h2>
                </div>
                <a
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-3 sm:px-4 bg-[#137fec] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#137fec]/90 transition-colors shrink-0 ml-2"
                  href="#download-form"
                >
                  <span className="truncate sm:hidden">Get Prompts</span>
                  <span className="truncate hidden sm:block">Get My Free Prompts</span>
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
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#137fec]/10 text-[#137fec] text-sm font-semibold">
                      <span className="material-symbols-outlined text-base">star</span>
                      <span>Featured at NACAC 2024</span>
                    </div>

                    <div className="flex flex-col gap-3 text-center">
                      <h1 className="text-[#111418] text-[4.2vw] sm:text-5xl font-black leading-tight tracking-[-0.033em] whitespace-nowrap">
                        Stop Drowning in Paperwork & Parent Emails.
                      </h1>
                      <h2 className="text-[#617589] text-base font-normal leading-normal sm:text-lg max-w-3xl mx-auto">
                        Get the exact 100 copy-and-paste AI prompts 5,000+ counselors use daily to reclaim 5–10 hours every week.
                      </h2>
                    </div>

                    <a
                      className="flex w-full sm:w-auto max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#137fec] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#137fec]/90 transition-colors"
                      href="#download-form"
                    >
                      <span className="truncate">Get My Free Prompts (30 seconds)</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Problem Statement */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4 max-w-3xl mx-auto">
                  <p className="text-[#617589] text-lg leading-relaxed">
                    Rec letters, crisis notes, college lists, parent updates — you’re buried in repetitive writing while students actually need you for.
                  </p>
                </div>
              </section>

              {/* Value Proposition Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">What's Inside</h2>
                  <p className="mt-4 text-lg text-[#617589]">All tested in real schools, works instantly with ChatGPT, Claude, Gemini.</p>
                </div>
                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 px-4">
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#137fec]/10 text-[#137fec] mb-4">
                      <span className="material-symbols-outlined">schedule</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">25 Scheduling & Admin</h3>
                    <p className="mt-2 text-sm text-[#617589]">Checklists, trackers, crisis flowcharts.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#137fec]/10 text-[#137fec] mb-4">
                      <span className="material-symbols-outlined">self_improvement</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">25 SEL & Support</h3>
                    <p className="mt-2 text-sm text-[#617589]">Mindfulness scripts, calm corners, coping tools.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#137fec]/10 text-[#137fec] mb-4">
                      <span className="material-symbols-outlined">school</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">25 College & Career</h3>
                    <p className="mt-2 text-sm text-[#617589]">Resume templates, FAFSA handouts, essay checklists.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#137fec]/10 text-[#137fec] mb-4">
                      <span className="material-symbols-outlined">forum</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">25 Parent Communication</h3>
                    <p className="mt-2 text-sm text-[#617589]">Progress updates, workshop invites, crisis letters.</p>
                  </div>
                </div>
              </section>

              {/* Social Proof Section */}
              <section className="py-10 sm:py-16">
                <div className="px-4">
                  <h4 className="text-[#617589] text-sm font-bold leading-normal tracking-[0.015em] py-2 text-center">
                    Featured at NACAC 2024 • Used by 5,000+ counselors nationwide
                  </h4>
                </div>
              </section>

              {/* Testimonial Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">What Counselors Are Saying</h2>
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
                        className={`w-2 h-2 rounded-full transition-all ${index === currentTestimonial ? 'bg-[#137fec] w-8' : 'bg-gray-300'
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
                      Ready to get your week back?
                    </h2>
                    <p className="mt-4 text-lg text-[#617589]">
                      Drop your email for instant access.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <label className="sr-only" htmlFor="first-name">First Name</label>
                          <input
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#137fec] focus:border-[#137fec] outline-none"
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
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#137fec] focus:border-[#137fec] outline-none"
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
                        className="flex items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#137fec] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#137fec]/90 transition-colors disabled:opacity-50"
                        type="submit"
                        disabled={isSubmitting}
                      >
                        <span className="truncate">
                          {isSubmitting ? 'Sending...' : 'Get My Free Prompts'}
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
                      question: "What exactly are these 100 AI prompts for school counselors?",
                      answer: "100 ready-to-copy prompts organized into Scheduling & Admin, SEL & Support, College & Career, and Parent Communication — proven to save 5–10 hours weekly in real schools across the country."
                    },
                    {
                      question: "Do the prompts actually work with ChatGPT, Claude, and Gemini?",
                      answer: "Yes — every prompt is model-agnostic and produces clean, professional output on ChatGPT, Claude, Gemini, Perplexity, or any major AI tool in under 10 seconds."
                    },
                    {
                      question: "How much time do counselors really save with these prompts?",
                      answer: "Average reported savings is 7 hours per week; many cut rec-letter writing from 2 hours to under 12 minutes and parent emails from 45 minutes to 5."
                    },
                    {
                      question: "Were these prompts really featured at NACAC 2024?",
                      answer: "Yes — distributed to attendees and demonstrated live in two packed sessions at the 2024 NACAC Conference in Los Angeles."
                    },
                    {
                      question: "Is this actually free and spam-free?",
                      answer: "100% free, instant PDF download. You get one email with the file attached and nothing else — we protect your inbox like we protect student data."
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
                        <span className={`material-symbols-outlined text-[#137fec] transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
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
                <p className="text-sm text-[#617589]">© 2024 AI Prompts for Counselors. All rights reserved.</p>
                <div className="flex gap-6 text-[#617589]">
                  <a className="hover:text-[#137fec] transition-colors" href="#">Privacy Policy</a>
                  <a className="hover:text-[#137fec] transition-colors" href="#">Terms of Service</a>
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

export default AIPrompts;
