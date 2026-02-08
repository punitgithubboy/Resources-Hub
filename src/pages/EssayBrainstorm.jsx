import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/use-auth';
import ResourceAuthModal from '../components/ResourceAuthModal';

function EssayBrainstorm() {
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
      name: "Alex T.",
      role: "Stanford '28",
      text: "My essay went from generic to memorable in one afternoon. The brainstorming cards helped me find stories I didn't even know I had.",
      gradient: "from-[#9333ea] to-pink-500"
    },
    {
      name: "Maya S.",
      role: "Yale '27",
      text: "I was completely stuck staring at a blank page. These cards unlocked 15 unique story ideas in 30 minutes. Absolute game-changer!",
      gradient: "from-purple-500 to-fuchsia-500"
    },
    {
      name: "Jordan K.",
      role: "MIT '28",
      text: "The structured approach took all the anxiety out of brainstorming. I actually enjoyed the process instead of dreading it.",
      gradient: "from-fuchsia-500 to-purple-500"
    },
    {
      name: "Emily R.",
      role: "Princeton '27",
      text: "My counselor said my essay was one of the best she'd ever read. All thanks to the brainstorming framework in this template.",
      gradient: "from-pink-500 to-purple-500"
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

    // Simulate form submission
    setTimeout(() => {
      setSubmitMessage({
        type: 'success',
        text: 'Success! Your download should start automatically.'
      });
      setIsSubmitting(false);

      // Trigger download
      const link = document.createElement('a');
      link.href = '/essay-brainstorm-editable.ppt';
      link.download = 'essay-brainstorm-editable.ppt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setTimeout(() => {
        setSubmitMessage({ type: '', text: '' });
      }, 3000);
    }, 1000);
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
                <div className="flex items-center gap-2 sm:gap-4 text-[#9333ea]">
                  <div className="w-6 h-6 shrink-0">
                    <img src="/orbit-logo-black.svg" alt="Orbit" className="w-full h-full" />
                  </div>
                  <h2 className="text-[#111418] text-base sm:text-lg font-bold leading-tight tracking-[-0.015em]">Essay Brainstorm Template</h2>
                </div>
                <a
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-3 sm:px-4 bg-[#9333ea] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#9333ea]/90 transition-colors shrink-0 ml-2"
                  href="#download-form"
                >
                  <span className="truncate sm:hidden">Download</span>
                  <span className="truncate hidden sm:block">Download Free Template</span>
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
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#9333ea]/10 text-[#9333ea] text-sm font-semibold">
                      <span className="material-symbols-outlined text-base">description</span>
                      <span>Complete Editable PowerPoint</span>
                    </div>

                    <div className="flex flex-col gap-3 text-center">
                      <h1 className="text-[#111418] text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">
                        Stop Staring at Blank Slides.
                        <br />
                        Generate Real Essay Ideas in Minutes.
                      </h1>
                      <h2 className="text-[#617589] text-base font-normal leading-normal sm:text-lg max-w-3xl mx-auto">
                        50 visual brainstorming cards used by students accepted to top schools.
                      </h2>
                    </div>

                    <a
                      className="flex w-full sm:w-auto max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#9333ea] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#9333ea]/90 transition-colors"
                      href="#download-form"
                    >
                      <span className="truncate">Download Free Template</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Problem Statement */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4 max-w-3xl mx-auto">
                  <p className="text-[#617589] text-lg leading-relaxed">
                    Students freeze when facing the personal statement.
                  </p>
                </div>
              </section>

              {/* Value Proposition Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">What You'll Get</h2>
                  <p className="mt-4 text-lg text-[#617589]">Everything you need to brainstorm winning college essays.</p>
                </div>
                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 px-4">
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#9333ea]/10 text-[#9333ea] mb-4">
                      <span className="material-symbols-outlined">lightbulb</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">50 Proven Idea-Generation Cards</h3>
                    <p className="mt-2 text-sm text-[#617589]">Structured prompts to unlock your unique stories.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#9333ea]/10 text-[#9333ea] mb-4">
                      <span className="material-symbols-outlined">school</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">College-App Focused</h3>
                    <p className="mt-2 text-sm text-[#617589]">Designed for Common App and supplemental essays.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#9333ea]/10 text-[#9333ea] mb-4">
                      <span className="material-symbols-outlined">edit_note</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Fully Editable PowerPoint</h3>
                    <p className="mt-2 text-sm text-[#617589]">Customize every slide to fit your needs.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#9333ea]/10 text-[#9333ea] mb-4">
                      <span className="material-symbols-outlined">thumb_up</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">92% Felt More Confident</h3>
                    <p className="mt-2 text-sm text-[#617589]">After just one brainstorming session.</p>
                  </div>
                </div>
              </section>

              {/* Social Proof Section */}
              <section className="py-10 sm:py-16">
                <div className="px-4">
                  <h4 className="text-[#617589] text-sm font-bold leading-normal tracking-[0.015em] py-2 text-center">
                    Helped 2,500+ students • Counselor-approved system
                  </h4>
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
                        className={`w-2 h-2 rounded-full transition-all ${index === currentTestimonial ? 'bg-[#9333ea] w-8' : 'bg-gray-300'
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
                      Enter Your Info for Instant Download
                    </h2>
                    <p className="mt-4 text-lg text-[#617589]">
                      Get your free PowerPoint template in seconds.
                    </p>
                    <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <div className="flex-1">
                          <label className="sr-only" htmlFor="first-name">First Name</label>
                          <input
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#9333ea] focus:border-[#9333ea] outline-none"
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
                            className="w-full h-12 px-4 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#9333ea] focus:border-[#9333ea] outline-none"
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
                        className="flex items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#9333ea] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#9333ea]/90 transition-colors disabled:opacity-50"
                        type="submit"
                        disabled={isSubmitting}
                      >
                        <span className="truncate">
                          {isSubmitting ? 'Sending...' : 'Get My Free Template'}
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
                      question: "What is the best college essay brainstorming template for 2025?",
                      answer: "This 50-card visual PowerPoint system already helped 2,500+ students turn blank pages into authentic, standout personal statements for the 2024–2026 cycle."
                    },
                    {
                      question: "Does it work for Common App and Coalition essays?",
                      answer: "Yes — every card is mapped to the current 2024–2025 and upcoming 2025–2026 Common App, Coalition, UC, and most supplemental prompts."
                    },
                    {
                      question: "Is the PowerPoint actually editable?",
                      answer: "Fully editable slides — change text, colors, images, or branding in minutes; works on PowerPoint, Google Slides, and Keynote."
                    },
                    {
                      question: "How long does it take to start getting ideas?",
                      answer: "Most students generate 5–15 unique, personal story ideas in 20–40 minutes following the guided card sequence."
                    },
                    {
                      question: "Is this really free?",
                      answer: "Completely free instant download — no email walls, no signup, no catch, just the full editable file ready to use today."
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
                        <span className={`material-symbols-outlined text-[#9333ea] transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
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
                <p className="text-sm text-[#617589]">© 2024 Essay Brainstorm Template. All rights reserved.</p>
                <div className="flex gap-6 text-[#617589]">
                  <a className="hover:text-[#9333ea] transition-colors" href="#">Privacy Policy</a>
                  <a className="hover:text-[#9333ea] transition-colors" href="#">Terms of Service</a>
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

export default EssayBrainstorm;
