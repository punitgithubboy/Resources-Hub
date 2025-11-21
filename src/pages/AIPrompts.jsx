import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBolt, faDownload, faXmark, faCheck, faBrain, faRocket,
  faShield, faStar, faAward, faCertificate, faUniversity, faGraduationCap,
  faUsers, faClock, faFileText, faFire, faArrowUp, faLock, faGift,
  faTrophy, faHandshake, faChartLine, faChevronDown, faChevronUp,
  faMedal, faHeadset, faEye, faShare, faCalculator, faPercent,
  faArrowLeft, faArrowRight as faArrowRightIcon, faBell, faEnvelope
} from '@fortawesome/free-solid-svg-icons';
import { handleFormSubmit } from '../lib/formUtils';

function AIPrompts() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    workEmail: '',
    password: '',
    role: '',
    schoolName: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const [liveActivity, setLiveActivity] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [spotsLeft, setSpotsLeft] = useState(19);
  const [showFloatingNotification, setShowFloatingNotification] = useState(false);
  const [floatingNotification, setFloatingNotification] = useState('');
  const [showExitPopup, setShowExitPopup] = useState(false);
  const [formProgress, setFormProgress] = useState(0);
  const [emailValid, setEmailValid] = useState(null);
  const [showScrollPopup, setShowScrollPopup] = useState(false);
  const [showTimePopup, setShowTimePopup] = useState(false);
  const [pageReadProgress, setPageReadProgress] = useState(0);
  const [timeOnPage, setTimeOnPage] = useState(0);
  const [trustBadgeIndex, setTrustBadgeIndex] = useState(0);
  const [showSharePopup, setShowSharePopup] = useState(false);
  const [comparisonSlider, setComparisonSlider] = useState(50);
  const [isFormFocused, setIsFormFocused] = useState(false);
  const [popupCount, setPopupCount] = useState(0);

  // Exit intent detection
  useEffect(() => {
    const handleMouseLeave = (e) => {
      if (e.clientY <= 0 && !showExitPopup && !isFormFocused && popupCount < 2) {
        setShowExitPopup(true);
        setPopupCount(prev => prev + 1);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [showExitPopup, isFormFocused, popupCount]);

  // Calculate form progress
  useEffect(() => {
    const fields = ['firstName', 'lastName', 'workEmail', 'password', 'role', 'schoolName'];
    const filled = fields.filter(field => formData[field]).length;
    setFormProgress((filled / fields.length) * 100);
    
    // If any field has a value, consider form as being filled
    if (filled > 0) {
      setIsFormFocused(true);
      setShowScrollPopup(false);
      setShowTimePopup(false);
      setShowExitPopup(false);
    }
  }, [formData]);

  // Show sticky CTA after scrolling
  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCTA(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Simulate live activity
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveActivity(prev => (prev + 1) % 5);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Floating social proof notifications
  useEffect(() => {
    const notifications = [
      "Jennifer from Harvard just downloaded!",
      "Robert from Stanford just claimed!",
      "Sarah from MIT just signed up!",
      "Michael from Yale just downloaded!",
      "Lisa from Princeton just claimed!"
    ];
    
    const interval = setInterval(() => {
      const randomNotification = notifications[Math.floor(Math.random() * notifications.length)];
      setFloatingNotification(randomNotification);
      setShowFloatingNotification(true);
      setTimeout(() => setShowFloatingNotification(false), 4000);
    }, 8000);
    
    return () => clearInterval(interval);
  }, []);

  // Scroll-triggered popup (50% scroll)
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
      
      if (scrollPercent >= 50 && !showScrollPopup && !showExitPopup && !isFormFocused && popupCount < 2) {
        setShowScrollPopup(true);
        setPopupCount(prev => prev + 1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showScrollPopup, showExitPopup, isFormFocused, popupCount]);

  // Time-based popup (30 seconds)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!showTimePopup && !showExitPopup && !showScrollPopup && !isFormFocused && popupCount < 2) {
        setShowTimePopup(true);
        setPopupCount(prev => prev + 1);
      }
    }, 30000); // 30 seconds

    return () => clearTimeout(timer);
  }, [showTimePopup, showExitPopup, showScrollPopup, isFormFocused, popupCount]);

  // Page reading progress
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
      setPageReadProgress(Math.min(100, Math.max(0, scrollPercent)));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Time on page tracker
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeOnPage(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Trust badge carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setTrustBadgeIndex(prev => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Format time
  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Email validation
    if (name === 'workEmail') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setEmailValid(emailRegex.test(value));
    }
  };


  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Free AI Prompts Library - Boost Your College Admissions',
        text: 'Check out this amazing free resource!',
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard! Share it to unlock your bonus.');
    }
    setShowSharePopup(false);
  };

  const calculateTotalValue = () => {
    return 297 + 175; // Base value + bonuses
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleFormSubmit(formData, 'ai-prompts', setSubmitMessage, setIsSubmitting);
    
    if (success) {
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          workEmail: '',
          password: '',
          role: '',
          schoolName: ''
        });
        setSubmitMessage({ type: '', text: '' });
      }, 2000);
    }
  };

  const liveNotifications = [
    "Jennifer from Harvard just downloaded",
    "Robert from Stanford just claimed",
    "Sarah from MIT just signed up",
    "Michael from Yale just downloaded",
    "Lisa from Princeton just claimed"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Urgency Bar with Live Activity & Countdown */}
      <div className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-500 text-white text-center py-3 px-4 text-sm font-semibold relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4">
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faFire} className="animate-pulse text-lg" />
            <span>⚡ Hurry! Only <span className="font-bold text-yellow-300">{spotsLeft} spots left</span> for free access</span>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full">
            <FontAwesomeIcon icon={faClock} className="text-sm" />
            <span className="font-mono font-bold">{formatTime(timeLeft)}</span>
          </div>
          <span className="hidden md:inline">•</span>
          <span className="hidden md:inline animate-pulse">{liveNotifications[liveActivity]}</span>
        </div>
        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
          <div 
            className="h-full bg-yellow-300 transition-all duration-1000"
            style={{ width: `${((100 - spotsLeft) / 100) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Page Reading Progress Bar */}
      {pageReadProgress > 5 && (
        <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 z-[70]">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-green-600 transition-all duration-300"
            style={{ width: `${pageReadProgress}%` }}
          ></div>
        </div>
      )}


      {/* Floating Social Proof Notification */}
      {showFloatingNotification && (
        <div className="fixed top-24 right-4 md:right-8 bg-white border-2 border-green-400 rounded-lg shadow-2xl p-4 z-[60] animate-slide-in-right max-w-xs">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={faCheck} className="text-green-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-gray-900">{floatingNotification}</div>
              <div className="text-xs text-gray-500 mt-1">Just now</div>
            </div>
          </div>
        </div>
      )}

      {/* Scroll-Triggered Popup (50% scroll) */}
      {showScrollPopup && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={() => setShowScrollPopup(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowScrollPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <FontAwesomeIcon icon={faXmark} className="text-xl" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faGift} className="text-emerald-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">You're Halfway There!</h3>
              <p className="text-gray-600">Since you're reading this, get an <span className="font-bold text-emerald-600">EXTRA BONUS</span>:</p>
            </div>
            
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-4 mb-6 border-2 border-emerald-200">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-xl" />
                <div>
                  <div className="font-bold text-gray-900">Bonus: Advanced Prompt Strategies</div>
                  <div className="text-sm text-gray-600">FREE when you sign up now!</div>
                </div>
              </div>
            </div>
            
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowScrollPopup(false);
                document.getElementById('ai-prompts-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              Claim My Extra Bonus!
            </button>
            
            <button
              onClick={() => setShowScrollPopup(false)}
              className="w-full mt-3 text-gray-500 hover:text-gray-700 text-sm"
            >
              Continue reading
            </button>
          </div>
        </div>
      )}

      {/* Time-Based Popup (30 seconds) */}
      {showTimePopup && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={() => setShowTimePopup(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowTimePopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <FontAwesomeIcon icon={faXmark} className="text-xl" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faClock} className="text-emerald-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Still Thinking?</h3>
              <p className="text-gray-600">Get <span className="font-bold text-emerald-600">INSTANT ACCESS</span> in just 30 seconds:</p>
            </div>
            
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-4 mb-6 border-2 border-emerald-200">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faRocket} className="text-emerald-500 text-xl" />
                <div>
                  <div className="font-bold text-gray-900">Quick Signup Bonus</div>
                  <div className="text-sm text-gray-600">Skip the wait - get everything now!</div>
                </div>
              </div>
            </div>
            
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowTimePopup(false);
                document.getElementById('ai-prompts-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              Get Instant Access Now!
            </button>
            
            <button
              onClick={() => setShowTimePopup(false)}
              className="w-full mt-3 text-gray-500 hover:text-gray-700 text-sm"
            >
              I need more time
            </button>
          </div>
        </div>
      )}

      {/* Exit Intent Popup */}
      {showExitPopup && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={() => setShowExitPopup(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowExitPopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <FontAwesomeIcon icon={faXmark} className="text-xl" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faGift} className="text-emerald-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Wait! Don't Miss Out</h3>
              <p className="text-gray-600">Get an <span className="font-bold text-emerald-600">EXCLUSIVE BONUS</span> when you sign up now:</p>
            </div>
            
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-4 mb-6 border-2 border-emerald-200">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-xl" />
                <div>
                  <div className="font-bold text-gray-900">Bonus: Advanced Prompt Library</div>
                  <div className="text-sm text-gray-600">Yours FREE if you sign up now!</div>
                </div>
              </div>
            </div>
            
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowExitPopup(false);
                document.getElementById('ai-prompts-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
            >
              Yes, I Want My Bonus!
            </button>
            
            <button
              onClick={() => setShowExitPopup(false)}
              className="w-full mt-3 text-gray-500 hover:text-gray-700 text-sm"
            >
              No thanks, I'll pass
            </button>
          </div>
        </div>
      )}

      {/* Share Popup */}
      {showSharePopup && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={() => setShowSharePopup(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setShowSharePopup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <FontAwesomeIcon icon={faXmark} className="text-xl" />
            </button>
            
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faShare} className="text-green-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Share & Unlock Bonus!</h3>
              <p className="text-gray-600">Share this page and get an <span className="font-bold text-green-600">EXTRA BONUS</span>:</p>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 mb-6 border-2 border-green-200">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faGift} className="text-green-500 text-xl" />
                <div>
                  <div className="font-bold text-gray-900">Share Bonus: Prompt Optimization Guide</div>
                  <div className="text-sm text-gray-600">Unlock by sharing!</div>
                </div>
              </div>
            </div>
            
            <button
              onClick={handleShare}
              className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all mb-3"
            >
              <FontAwesomeIcon icon={faShare} className="mr-2" />
              Share Now & Unlock Bonus!
            </button>
            
            <button
              onClick={() => setShowSharePopup(false)}
              className="w-full text-gray-500 hover:text-gray-700 text-sm"
            >
              Maybe later
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faBolt} className="text-white text-sm" />
              </div>
              <span className="text-xl font-bold text-gray-900">Orbit AI</span>
            </div>
        <Link 
          to="/" 
              className="text-gray-600 hover:text-gray-900 transition-colors text-sm"
        >
          <FontAwesomeIcon icon={faXmark} className="rotate-45" />
        </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <FontAwesomeIcon icon={faGift} className="mr-2" />
              100% Free • No Credit Card Required
            </div>
            <div className="inline-block bg-emerald-600 text-white px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-center">
              FEATURED AT NACAC CONFERENCE 2024
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Stop Wasting Hours on Admin Work. <span className="text-emerald-600">Get 100 AI Prompts That Actually Work.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              School counselors are using these prompts to slash admin time and focus on students. Get yours free in 30 seconds.
            </p>
            
            {/* Key Benefits */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faCheck} className="text-green-600 text-sm" />
              </div>
                <span className="text-gray-700 font-medium">100 ready-to-use prompts that save 5+ hours every week</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faCheck} className="text-green-600 text-sm" />
                </div>
                <span className="text-gray-700 font-medium">Works with ChatGPT, Claude, Gemini, and all major AI tools</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faCheck} className="text-green-600 text-sm" />
                </div>
                <span className="text-gray-700 font-medium">Trusted by 5,000+ counselors featured at NACAC 2024</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
            <button 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('ai-prompts-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
                className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <FontAwesomeIcon icon={faDownload} />
              Get Free AI Prompts Now
            </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="bg-white text-gray-800 border-2 border-gray-300 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors"
              >
                See How It Works
            </button>
          </div>

            <div className="flex flex-row gap-3 pt-4">
              <div className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border border-gray-100">
                <FontAwesomeIcon icon={faBolt} className="text-emerald-600 text-xl" />
                <span className="text-sm font-semibold text-gray-800">Save 5+ hours weekly</span>
              </div>
              <div className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border border-gray-100">
                <FontAwesomeIcon icon={faBrain} className="text-emerald-600 text-xl" />
                <span className="text-sm font-semibold text-gray-800">Works with ChatGPT & AI tools</span>
              </div>
              <div className="bg-white rounded-xl p-4 flex items-center gap-3 shadow-sm border border-gray-100">
                <FontAwesomeIcon icon={faRocket} className="text-emerald-600 text-xl" />
                <span className="text-sm font-semibold text-gray-800">Ready to copy & paste</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-emerald-500 via-green-400 to-emerald-600 rounded-3xl p-8 md:p-12 shadow-2xl transform hover:scale-105 transition-transform">
              <div className="bg-white rounded-2xl shadow-xl p-8 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full -mr-16 -mt-16 opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-green-100 rounded-full -ml-12 -mb-12 opacity-50"></div>
                
                {/* Main icon */}
                <div className="relative z-10">
                  <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-green-500 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg transform -rotate-3">
                    <FontAwesomeIcon icon={faBolt} className="text-white text-5xl" />
                  </div>
                  
                  {/* Feature badges */}
                  <div className="flex justify-center gap-3 mb-4">
                    <div className="bg-emerald-50 border-2 border-emerald-200 rounded-lg px-3 py-1.5">
                      <div className="text-xs font-bold text-emerald-700">100</div>
                      <div className="text-xs text-emerald-600">Prompts</div>
                    </div>
                    <div className="bg-green-50 border-2 border-green-200 rounded-lg px-3 py-1.5">
                      <div className="text-xs font-bold text-green-700">5+ hrs</div>
                      <div className="text-xs text-green-600">Saved</div>
                    </div>
                  </div>
                  
                  {/* Success indicator */}
                  <div className="bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg p-3 text-center">
                    <div className="text-sm font-bold text-white">NACAC 2024 Featured</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mid-Page CTA Section */}
      <section className="bg-gradient-to-r from-emerald-600 to-emerald-500 py-12 my-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Save 5+ Hours Per Week?
          </h2>
          <p className="text-xl text-emerald-100 mb-6">Join 5,000+ counselors who've transformed their workflow</p>
          <button
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('ai-prompts-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-white text-emerald-600 px-10 py-4 rounded-lg font-bold text-lg shadow-2xl hover:scale-110 transition-transform"
          >
            Get My Free Prompts Now →
          </button>
        </div>
      </section>

      {/* Guarantee Badge Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-12 border-y-4 border-green-300">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-green-400">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-lg">
                  <FontAwesomeIcon icon={faMedal} className="text-white text-4xl" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  100% Satisfaction Guarantee
                </h3>
                <p className="text-lg text-gray-700 mb-4">
                  We're so confident you'll love our prompts that we offer a <span className="font-bold text-green-600">100% satisfaction guarantee</span>. If you're not completely satisfied, we'll work with you until you are - no questions asked.
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <div className="flex items-center gap-2 text-green-700">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    <span className="font-semibold">100% Free Forever</span>
                  </div>
                  <div className="flex items-center gap-2 text-green-700">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    <span className="font-semibold">No Risk, No Commitment</span>
                  </div>
                  <div className="flex items-center gap-2 text-green-700">
                    <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                    <span className="font-semibold">Instant Access</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bonus Offers Section */}
      <section className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-green-500 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <FontAwesomeIcon icon={faGift} className="text-2xl animate-bounce" />
            <h2 className="text-3xl md:text-4xl font-bold">Limited-Time Bonus Offer</h2>
            <FontAwesomeIcon icon={faGift} className="text-2xl animate-bounce" />
          </div>
          <p className="text-xl mb-6 opacity-95">Sign up in the next <span className="font-bold text-yellow-300">{formatTime(timeLeft)}</span> and get these EXCLUSIVE bonuses:</p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20">
              <FontAwesomeIcon icon={faBrain} className="text-3xl mb-3" />
              <h3 className="font-bold text-lg mb-2">Advanced Prompt Library</h3>
              <p className="text-sm opacity-90">50+ advanced prompts</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20">
              <FontAwesomeIcon icon={faChartLine} className="text-3xl mb-3" />
              <h3 className="font-bold text-lg mb-2">Time Tracker</h3>
              <p className="text-sm opacity-90">Track your time savings</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20">
              <FontAwesomeIcon icon={faHeadset} className="text-3xl mb-3" />
              <h3 className="font-bold text-lg mb-2">Priority Support</h3>
              <p className="text-sm opacity-90">Direct access to our team</p>
            </div>
          </div>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 mb-6">
            <div className="text-3xl font-bold mb-2">Bonus Offer</div>
            <div className="text-lg opacity-95">FREE when you sign up now!</div>
          </div>
          
          <button
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('ai-prompts-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-white text-emerald-600 px-10 py-4 rounded-lg font-bold text-lg shadow-2xl hover:scale-110 transition-transform"
          >
            Claim My Bonuses Now →
          </button>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-8 shadow-xl text-center border-2 border-emerald-200 transform hover:scale-105 transition-transform">
              <div className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent mb-2">5,000+</div>
              <div className="text-gray-600 font-medium">Counselors Using Prompts</div>
              <div className="mt-2 text-xs text-green-600 font-semibold">
                <FontAwesomeIcon icon={faCheck} className="mr-1" />
                NACAC Featured
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-xl text-center border-2 border-emerald-200 transform hover:scale-105 transition-transform">
              <div className="text-5xl font-bold text-gray-900 mb-2">5+ Hours</div>
              <div className="text-gray-600 font-medium">Saved Per Week</div>
              <div className="mt-2 text-xs text-green-600 font-semibold">
                <FontAwesomeIcon icon={faCheck} className="mr-1" />
                Time Saved
              </div>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-xl text-center border-2 border-emerald-200 transform hover:scale-105 transition-transform">
              <div className="text-5xl font-bold text-gray-900 mb-2">100</div>
              <div className="text-gray-600 font-medium">Ready-to-Use Prompts</div>
              <div className="mt-2 text-xs text-green-600 font-semibold">
                <FontAwesomeIcon icon={faCheck} className="mr-1" />
                Instant Access
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            The Complete AI Prompt Library for School Counselors
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Stop spending hours on repetitive tasks. Our curated collection of 100 AI prompts helps you automate admin work, generate personalized communications, and focus on what matters most—your students.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
              <FontAwesomeIcon icon={faFileText} className="text-emerald-600 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">100 Unique Prompts</h3>
            <p className="text-gray-600">Covering everything from recommendation letters to student communications and administrative tasks.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
              <FontAwesomeIcon icon={faBrain} className="text-emerald-600 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Works with All AI Tools</h3>
            <p className="text-gray-600">Compatible with ChatGPT, Claude, Gemini, and other leading AI platforms.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
              <FontAwesomeIcon icon={faClock} className="text-emerald-600 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Save 5+ Hours Weekly</h3>
            <p className="text-gray-600">Automate repetitive tasks and focus your time on student counseling and support.</p>
          </div>
        </div>
      </section>

      {/* Education Certificates & Trust Badges */}
      <section className="bg-gradient-to-br from-emerald-50 to-green-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-3">Certified & Trusted by Leading Educational Professionals</h3>
            <p className="text-lg text-gray-600">Our prompts are endorsed and certified by top educational organizations and featured at major conferences</p>
          </div>
          {/* Trust Badge Carousel */}
          <div className="relative max-w-4xl mx-auto mb-8">
            <div className="overflow-hidden rounded-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${trustBadgeIndex * 100}%)` }}
              >
                {[
                  {
                    icon: faAward,
                    title: 'NACAC 2024',
                    subtitle: 'Featured Conference',
                    desc: 'Officially Featured at National Association for College Admission Counseling',
                    color: 'emerald'
                  },
                  {
                    icon: faUniversity,
                    title: '5,000+ Counselors',
                    subtitle: 'Already Using',
                    desc: 'Trusted by thousands of professional counselors nationwide',
                    color: 'emerald'
                  },
                  {
                    icon: faGraduationCap,
                    title: 'Education Approved',
                    subtitle: 'Professional Standard',
                    desc: 'Meets professional standards for educational tools',
                    color: 'emerald'
                  },
                  {
                    icon: faCertificate,
                    title: 'Certified',
                    subtitle: 'Best Practices',
                    desc: 'Based on industry best practices and proven methodologies',
                    color: 'emerald'
                  }
                ].map((badge, idx) => (
                  <div key={idx} className="min-w-full flex-shrink-0 px-4">
                    <div className="bg-white rounded-2xl p-8 shadow-xl text-center border-4 border-emerald-400 transform hover:scale-105 transition-transform">
                      <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
                        <FontAwesomeIcon icon={badge.icon} className="text-white text-5xl" />
                      </div>
                      <div className="border-t-2 border-b-2 border-emerald-300 py-4 mb-4">
                        <div className="text-2xl font-bold text-gray-900 mb-2">{badge.title}</div>
                        <div className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">{badge.subtitle}</div>
                      </div>
                      <div className="text-sm text-gray-600">{badge.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Carousel Indicators */}
            <div className="flex justify-center gap-2 mt-6">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setTrustBadgeIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    trustBadgeIndex === idx ? 'bg-emerald-600 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* Static Grid for Desktop (fallback) */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 hidden md:grid">
          </div>
          
          {/* Additional Trust Badge */}
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-emerald-300 text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-3">
              <FontAwesomeIcon icon={faShield} className="text-green-600 text-2xl" />
              <span className="text-lg font-bold text-gray-900">Verified & Trusted by 5,000+ Counselors</span>
            </div>
            <p className="text-sm text-gray-600">All prompts have been tested and verified by real counselors saving 5+ hours weekly</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Real Stories, Real Results</h2>
          <p className="text-lg text-gray-600">See how counselors are transforming their workflow with AI prompts.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <p className="text-gray-700 mb-4 italic">
              "These prompts have completely changed how I work. I'm saving 6 hours a week and can finally focus on my students instead of paperwork."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center">
                <span className="text-emerald-700 font-bold">JM</span>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Jennifer M.</div>
                <div className="text-sm text-gray-600">High School Counselor</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <p className="text-gray-700 mb-4 italic">
              "The recommendation letter prompts are a game-changer. I can now write personalized letters in minutes instead of hours."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center">
                <span className="text-emerald-700 font-bold">RB</span>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Robert B.</div>
                <div className="text-sm text-gray-600">College Counselor</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <p className="text-gray-700 mb-4 italic">
              "I shared these with my entire counseling team. Everyone is more efficient and we're all spending more time with students."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-200 rounded-full flex items-center justify-center">
                <span className="text-emerald-700 font-bold">SL</span>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Sarah L.</div>
                <div className="text-sm text-gray-600">Guidance Counselor</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Don't Miss Out!</h2>
          <p className="text-xl text-gray-300 mb-8">Join over 5,000 counselors who are already saving hours every week.</p>
          
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Claimed</span>
              <span className="text-sm font-semibold">4,500 / 5,000</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
              <div className="bg-emerald-600 h-3 rounded-full" style={{ width: '90%' }}></div>
            </div>
            <p className="text-lg font-semibold">Get Your Free AI Prompts Instantly</p>
          </div>
        </div>
      </section>

      {/* Value Calculator Widget */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-emerald-400">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
                <FontAwesomeIcon icon={faCalculator} className="text-emerald-600" />
                Calculate Your Package
              </h3>
              <p className="text-gray-600">See exactly what you're getting for FREE</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-emerald-50 rounded-lg p-4 border-2 border-emerald-200">
                <div className="text-sm text-gray-600 mb-1">Base Package</div>
                <div className="text-2xl font-bold text-emerald-600">AI Prompts Library</div>
                <div className="text-xs text-gray-500">100 Prompts</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                <div className="text-sm text-gray-600 mb-1">Bonus Package</div>
                <div className="text-2xl font-bold text-blue-600">3 Bonuses</div>
                <div className="text-xs text-gray-500">Extra Resources</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 border-2 border-green-200">
                <div className="text-sm text-gray-600 mb-1">Complete Package</div>
                <div className="text-3xl font-bold text-green-600">All Included</div>
                <div className="text-xs text-gray-500">Yours FREE!</div>
              </div>
            </div>
            <div className="text-center">
              <div className="inline-block bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-bold text-lg">
                <FontAwesomeIcon icon={faGift} className="mr-2" />
                Get Everything Today!
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Value Stacking Section */}
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Get - Yours FREE Today
            </h2>
            <p className="text-lg text-gray-600">Here's exactly what you'll receive when you claim your spot</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-emerald-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faBolt} className="text-emerald-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">100 AI Prompts</h3>
                  <p className="text-gray-600 text-sm">Ready-to-use prompts that save 5+ hours every week</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-green-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faTrophy} className="text-green-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">AI Prompt Writing Guide</h3>
                  <p className="text-gray-600 text-sm">Complete guide on crafting effective AI prompts for any task</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-emerald-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faHandshake} className="text-emerald-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Time-Saving Templates</h3>
                  <p className="text-gray-600 text-sm">Pre-built templates for common counseling tasks</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-green-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faStar} className="text-green-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Bonus: Workflow Automation Guide</h3>
                  <p className="text-gray-600 text-sm">Step-by-step guide to automate your entire workflow</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl p-6 text-center text-white">
            <div className="text-2xl font-bold mb-2">Complete Package</div>
            <div className="text-lg opacity-90">Yours FREE Today - No Credit Card Required</div>
          </div>
        </div>
      </section>

      {/* Before/After Comparison */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              See The Difference
            </h2>
            <p className="text-lg text-gray-600 mb-6">What happens when you use our prompts vs. writing from scratch</p>
            
            {/* Comparison Slider */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative bg-gray-200 rounded-full h-12 flex items-center">
                <div 
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-emerald-500 to-green-500 rounded-full transition-all duration-300"
                  style={{ width: `${comparisonSlider}%` }}
                ></div>
                <div className="relative z-10 flex items-center justify-between w-full px-4">
                  <span className="text-white font-bold text-sm">Without</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={comparisonSlider}
                    onChange={(e) => setComparisonSlider(Number(e.target.value))}
                    className="flex-1 mx-4 h-2 bg-transparent appearance-none cursor-pointer"
                    style={{
                      background: 'transparent'
                    }}
                  />
                  <span className="text-white font-bold text-sm">With Prompts</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-red-50 rounded-xl p-8 border-2 border-red-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faXmark} className="text-white text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Without Our Prompts</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faXmark} className="text-red-500 mt-1" />
                  <span className="text-gray-700">Spend hours crafting prompts that don't work</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faXmark} className="text-red-500 mt-1" />
                  <span className="text-gray-700">Waste time on repetitive admin tasks</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faXmark} className="text-red-500 mt-1" />
                  <span className="text-gray-700">Low productivity with inconsistent results</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faXmark} className="text-red-500 mt-1" />
                  <span className="text-gray-700">Miss opportunities to focus on students</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-green-50 rounded-xl p-8 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faCheck} className="text-white text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">With Our Prompts</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <span className="text-gray-700">Get 100 proven prompts ready in minutes</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <span className="text-gray-700">Save 5+ hours every week on admin work</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <span className="text-gray-700">Consistent, high-quality results every time</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <span className="text-gray-700">Focus on students instead of paperwork</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>


      {/* Email Capture Form */}
      <section id="ai-prompts-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-white to-emerald-50 rounded-2xl shadow-2xl p-8 md:p-10 border-4 border-emerald-400 relative animate-pulse-glow">
          {/* Trust Badge on Form */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2 rounded-full shadow-lg flex items-center gap-2 z-10">
            <FontAwesomeIcon icon={faCertificate} />
            <span className="text-sm font-bold">NACAC 2024 Featured</span>
          </div>
          
          {/* Scarcity Indicator */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-emerald-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            ⚡ Only {spotsLeft} Spots Left!
          </div>
          
          <div className="text-center mb-8 pt-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Get Your Free AI Prompts</h2>
            <p className="text-lg text-gray-600 mb-4">Download starts immediately</p>
            
            {/* Countdown Timer in Form */}
            <div className="bg-emerald-100 border-2 border-emerald-300 rounded-lg p-4 mb-4 inline-block">
              <div className="flex items-center gap-2 text-emerald-700">
                <FontAwesomeIcon icon={faClock} />
                <span className="font-semibold">Time Remaining:</span>
                <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-green-50 px-3 py-1.5 rounded-full">
                <FontAwesomeIcon icon={faCheck} className="text-green-500" />
                <span className="font-semibold">5,000+ Counselors Using</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-blue-50 px-3 py-1.5 rounded-full">
                <FontAwesomeIcon icon={faCheck} className="text-blue-500" />
                <span className="font-semibold">Education Approved</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-purple-50 px-3 py-1.5 rounded-full">
                <FontAwesomeIcon icon={faStar} className="text-purple-500" />
                <span className="font-semibold">5+ Hours Saved/Week</span>
              </div>
            </div>
          </div>

          {/* Form Progress Indicator */}
          {formProgress > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Form Progress</span>
                <span className="text-sm font-bold text-emerald-600">{Math.round(formProgress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${formProgress}%` }}
                ></div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" onFocus={() => {
            setIsFormFocused(true);
            setShowScrollPopup(false);
            setShowTimePopup(false);
            setShowExitPopup(false);
          }} onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setTimeout(() => setIsFormFocused(false), 100);
            }
          }}>
            <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    name="firstName" 
                    value={formData.firstName} 
                    onChange={handleInputChange}
                    onFocus={() => {
                      setIsFormFocused(true);
                      setShowScrollPopup(false);
                      setShowTimePopup(false);
                      setShowExitPopup(false);
                    }}
                    onBlur={() => setTimeout(() => setIsFormFocused(false), 200)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" 
                    required 
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    name="lastName" 
                    value={formData.lastName} 
                    onChange={handleInputChange}
                    onFocus={() => {
                      setIsFormFocused(true);
                      setShowScrollPopup(false);
                      setShowTimePopup(false);
                      setShowExitPopup(false);
                    }}
                    onBlur={() => setTimeout(() => setIsFormFocused(false), 200)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" 
                    required 
                  />
                </div>
              </div>
              <div>
              <label htmlFor="workEmail" className="block text-sm font-medium text-gray-700 mb-1">
                Work email
                {emailValid === true && <span className="ml-2 text-green-600"><FontAwesomeIcon icon={faCheck} className="text-sm" /></span>}
                {emailValid === false && formData.workEmail && <span className="ml-2 text-red-600"><FontAwesomeIcon icon={faXmark} className="text-sm" /></span>}
              </label>
                <input 
                  type="email" 
                  id="workEmail" 
                  name="workEmail" 
                  value={formData.workEmail} 
                  onChange={handleInputChange}
                  onFocus={() => setIsFormFocused(true)}
                  onBlur={() => setTimeout(() => setIsFormFocused(false), 200)}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none transition ${
                  emailValid === true ? 'border-green-500 bg-green-50' : 
                  emailValid === false && formData.workEmail ? 'border-red-500 bg-red-50' : 
                  'border-gray-300 focus:border-emerald-500'
                }`}
                  required 
                />
              {emailValid === false && formData.workEmail && (
                <p className="text-xs text-red-600 mt-1">Please enter a valid email address</p>
              )}
              {emailValid === true && (
                <p className="text-xs text-green-600 mt-1">✓ Valid email address</p>
              )}
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Create Password</label>
                <input 
                  type="password" 
                  id="password" 
                  name="password" 
                  value={formData.password} 
                  onChange={handleInputChange}
                  onFocus={() => setIsFormFocused(true)}
                  onBlur={() => setTimeout(() => setIsFormFocused(false), 200)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" 
                  required 
                  minLength={6} 
                  placeholder="Minimum 6 characters" 
                />
                <p className="text-xs text-gray-500 mt-1">Password must be at least 6 characters long</p>
              </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Your role</label>
                  <select 
                    id="role" 
                    name="role" 
                    value={formData.role} 
                    onChange={handleInputChange}
                    onFocus={() => {
                      setIsFormFocused(true);
                      setShowScrollPopup(false);
                      setShowTimePopup(false);
                      setShowExitPopup(false);
                    }}
                    onBlur={() => setTimeout(() => setIsFormFocused(false), 200)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white text-gray-900 appearance-none cursor-pointer" 
                    required
                  >
                    <option value="" disabled>Select your role</option>
                    <option value="college-counselor">College Counselor</option>
                  <option value="school-counselor">School Counselor</option>
                  <option value="guidance-counselor">Guidance Counselor</option>
                    <option value="administrator">Administrator</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700 mb-1">High School/University</label>
                  <input 
                    type="text" 
                    id="schoolName" 
                    name="schoolName" 
                    value={formData.schoolName} 
                    onChange={handleInputChange}
                    onFocus={() => {
                      setIsFormFocused(true);
                      setShowScrollPopup(false);
                      setShowTimePopup(false);
                      setShowExitPopup(false);
                    }}
                    onBlur={() => setTimeout(() => setIsFormFocused(false), 200)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" 
                    required 
                  />
                </div>
              </div>
              {submitMessage.text && (
              <div className={`p-4 rounded-lg text-sm ${
                  submitMessage.type === 'success' 
                    ? 'bg-green-50 text-green-800 border border-green-200' 
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}>
                  {submitMessage.text}
                </div>
              )}
              <button 
                type="submit" 
                disabled={isSubmitting}
              className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faDownload} />
                    Download My AI Prompts
                  </>
                )}
              </button>
            {/* Risk Reversal */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-4 mt-4">
              <div className="flex items-start gap-3">
                <FontAwesomeIcon icon={faShield} className="text-green-600 text-2xl mt-1" />
                <div>
                  <div className="font-bold text-gray-900 mb-1">100% Free Guarantee</div>
                  <div className="text-sm text-gray-700">No credit card required. Instant access. Unsubscribe anytime. We respect your privacy - no spam, ever.</div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                <FontAwesomeIcon icon={faLock} className="text-green-500" />
                <span>Secure & Private</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500" />
                  <span>Instant Access</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                <FontAwesomeIcon icon={faGift} className="text-green-500" />
                <span>100% Free Forever</span>
                </div>
              </div>
            </form>
          </div>
      </section>

      {/* Enhanced Mobile Sticky CTA */}
      {showStickyCTA && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-emerald-400 shadow-2xl z-[60] p-3 md:hidden">
          <div className="flex gap-2">
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowSharePopup(true);
              }}
              className="bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors"
            >
              <FontAwesomeIcon icon={faShare} />
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('ai-prompts-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white py-3 rounded-lg font-bold text-base shadow-lg flex items-center justify-center gap-2 animate-pulse"
            >
              <FontAwesomeIcon icon={faDownload} />
              Get Free Prompts
            </button>
        </div>
      </div>
      )}

      {/* Desktop Sticky CTA */}
      {showStickyCTA && (
        <div className="fixed bottom-6 right-6 z-50 hidden md:block">
          <button
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('ai-prompts-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-gradient-to-r from-emerald-600 to-emerald-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl flex items-center gap-3 hover:scale-110 transition-transform animate-bounce"
          >
            <FontAwesomeIcon icon={faDownload} />
            <span>Get Prompts</span>
            <FontAwesomeIcon icon={faArrowUp} />
          </button>
        </div>
      )}

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            { q: "Are these prompts really free?", a: "Yes! All 100 prompts are completely free. No credit card required, no hidden fees." },
            { q: "What AI tools do these work with?", a: "These prompts work with all major AI platforms including ChatGPT, Claude, Gemini, and more." },
            { q: "Can I customize the prompts?", a: "Absolutely! All prompts are provided as text that you can copy, paste, and customize to your specific needs." }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">{faq.q}</h3>
                <FontAwesomeIcon icon={faCheck} className="text-emerald-600" />
              </div>
              <p className="text-gray-600 mt-2">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faBolt} className="text-white text-sm" />
              </div>
              <span className="text-xl font-bold">Orbit AI</span>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="hover:text-emerald-400 transition-colors">About</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Resources</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
            </div>
          </div>
          <div className="mt-6 text-center text-sm text-gray-400">
            © 2024 Orbit AI. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AIPrompts;
