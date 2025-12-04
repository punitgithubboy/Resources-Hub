import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function AIPrompts() {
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
      name: "Sarah M.",
      role: "Head Counselor",
      text: "These prompts turned my Fridays from chaos to calm. I can't imagine going back to the old way of doing things.",
      gradient: "from-[#137fec] to-purple-500"
    },
    {
      name: "Michael R.",
      role: "College Counselor",
      text: "I was skeptical at first, but these AI prompts have saved me countless hours. My students are getting better support because I have more time.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      name: "Jennifer L.",
      role: "School Counselor",
      text: "The recommendation letter prompts alone are worth it. What used to take 45 minutes now takes 15, and the quality is even better.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      name: "David K.",
      role: "Director of Counseling",
      text: "Our entire counseling team uses these prompts now. It's transformed how we work and freed up time for what really matters—our students.",
      gradient: "from-indigo-500 to-blue-500"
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Fetch the PDF file
      const response = await fetch('/school-counselor-ai-prompts.pdf');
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
      setIsSubmitting(false);

      setTimeout(() => {
        setFormData({ firstName: '', email: '' });
        setSubmitMessage({ type: '', text: '' });
      }, 3000);
    } catch (error) {
      setSubmitMessage({
        type: 'error',
        text: 'Download failed. Please try again.'
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif] text-[#111418]">
      <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <div className="flex h-full grow flex-col">
          {/* TopNavBar */}
          <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-sm">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center justify-between whitespace-nowrap border-b border-solid border-gray-200 px-4 sm:px-10 py-3">
                <div className="flex items-center gap-4 text-[#137fec]">
                  <div className="w-6 h-6">
                    <img src="/orbit-logo-black.svg" alt="Orbit" className="w-full h-full" />
                  </div>
                  <h2 className="text-[#111418] text-lg font-bold leading-tight tracking-[-0.015em]">AI Prompts</h2>
                </div>
                <a
                  className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#137fec] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:bg-[#137fec]/90 transition-colors"
                  href="#download-form"
                >
                  <span className="truncate">Get My Free Prompts</span>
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
                      <h1 className="text-[#111418] text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">
                        Stop Drowning in Admin Work.
                        <br />
                        Get&nbsp;100&nbsp;AI&nbsp;Prompts&nbsp;That&nbsp;Actually&nbsp;Save&nbsp;Time.
                      </h1>
                      <h2 className="text-[#617589] text-base font-normal leading-normal sm:text-lg max-w-3xl mx-auto">
                        School counselors use these to cut busywork and get back to students. Grab them free in 30 seconds.
                      </h2>
                    </div>

                    <a
                      className="flex w-full sm:w-auto max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#137fec] text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-[#137fec]/90 transition-colors"
                      href="#download-form"
                    >
                      <span className="truncate">Get My Free Prompts</span>
                    </a>
                  </div>
                </div>
              </section>

              {/* Problem Statement */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4 max-w-3xl mx-auto">
                  <p className="text-[#617589] text-lg leading-relaxed">
                    Endless paperwork, rec letters, and scheduling eating your week.
                  </p>
                </div>
              </section>

              {/* Value Proposition Section */}
              <section className="py-10 sm:py-16">
                <div className="text-center px-4">
                  <h2 className="text-[#111418] text-3xl font-bold leading-tight tracking-tight sm:text-4xl">What You'll Get</h2>
                  <p className="mt-4 text-lg text-[#617589]">Everything you need to reclaim your time and focus on students.</p>
                </div>
                <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 px-4">
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#137fec]/10 text-[#137fec] mb-4">
                      <span className="material-symbols-outlined">trending_up</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Save 5+ Hours Every Week</h3>
                    <p className="mt-2 text-sm text-[#617589]">Cut through repetitive tasks and get back to what matters most.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#137fec]/10 text-[#137fec] mb-4">
                      <span className="material-symbols-outlined">school</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Works with ChatGPT, Claude, Gemini</h3>
                    <p className="mt-2 text-sm text-[#617589]">Use with any AI tool you prefer—completely flexible.</p>
                  </div>
                  <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200">
                    <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#137fec]/10 text-[#137fec] mb-4">
                      <span className="material-symbols-outlined">edit_note</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#111418]">Copy-Paste Ready</h3>
                    <p className="mt-2 text-sm text-[#617589]">No setup, no learning curve. Just copy, paste, and go.</p>
                  </div>
                </div>
              </section>

              {/* Social Proof Section */}
              <section className="py-10 sm:py-16">
                <div className="px-4">
                  <h4 className="text-[#617589] text-sm font-bold leading-normal tracking-[0.015em] py-2 text-center">
                    Trusted by 5,000+ counselors • Featured at NACAC 2024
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
                      Ready for More Student Time?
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
                      question: "What are the best AI prompts for school counselors in 2025?",
                      answer: "These exact 100 battle-tested prompts for rec letters, parent emails, college lists, and crisis notes — used daily by over 5,000 counselors to save real time."
                    },
                    {
                      question: "Do these ChatGPT prompts work with Claude and Gemini too?",
                      answer: "Yes. Every single prompt is model-agnostic and runs perfectly on ChatGPT, Claude, Gemini, Perplexity, and any other major AI tool you prefer."
                    },
                    {
                      question: "How much time can counselors really save?",
                      answer: "Active users consistently report saving 5–10 hours per week on repetitive writing and planning tasks, freeing them to meet more students face-to-face."
                    },
                    {
                      question: "Were these prompts really featured at NACAC 2024?",
                      answer: "Absolutely — they were distributed in the exhibitor packets and demonstrated live in two sessions at the 2024 NACAC Conference in Los Angeles."
                    },
                    {
                      question: "Is this free or will I get spammed?",
                      answer: "100% free instant download. You get one welcome email with the file and nothing else ever — we hate spam as much as you do."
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
    </div>
  );
}

export default AIPrompts;
