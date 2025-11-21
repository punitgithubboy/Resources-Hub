import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faDownload, faCheck, faXmark, faFileText, faShield, 
  faStar, faAward, faCertificate, faUniversity, faGraduationCap,
  faUsers, faBuilding, faRocket, faFire, faArrowUp, faLock, faGift,
  faClock, faTrophy, faHandshake, faChartLine, faChevronDown, faChevronUp,
  faMedal, faHeadset, faEye, faShare, faCalculator, faPercent, faArrowLeft,
  faArrowRight as faArrowRightIcon, faBell, faEnvelope
} from '@fortawesome/free-solid-svg-icons';
import { handleFormSubmit } from '../lib/formUtils';

function ResumeTemplate() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    studentLevel: '',
    schoolUniversity: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState({ type: '', text: '' });
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const [liveActivity, setLiveActivity] = useState(0);
  const [timeLeft, setTimeLeft] = useState(3600);
  const [spotsLeft, setSpotsLeft] = useState(23);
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
    const fields = ['firstName', 'lastName', 'email', 'password', 'studentLevel', 'schoolUniversity'];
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
      "Maria from Google just downloaded!",
      "John from Apple just claimed!",
      "Sarah from Amazon just signed up!",
      "David from Microsoft just downloaded!",
      "Lisa from Meta just claimed!"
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
    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      setEmailValid(emailRegex.test(value));
    }
  };


  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Free Resume Template - Boost Your College Admissions',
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
    const success = await handleFormSubmit(formData, 'resume', setSubmitMessage, setIsSubmitting);
    
    if (success) {
      setTimeout(() => {
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          password: '',
          studentLevel: '',
          schoolUniversity: ''
        });
        setSubmitMessage({ type: '', text: '' });
      }, 2000);
    }
  };

  const liveNotifications = [
    "Maria from Google just downloaded",
    "John from Apple just claimed",
    "Sarah from Amazon just signed up",
    "David from Microsoft just downloaded",
    "Lisa from Meta just claimed"
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Urgency Bar with Live Activity & Countdown */}
      <div className="bg-gradient-to-r from-red-600 via-red-500 to-pink-500 text-white text-center py-3 px-4 text-sm font-semibold relative overflow-hidden">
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
            className="h-full bg-gradient-to-r from-orange-500 to-orange-600 transition-all duration-300"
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
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faGift} className="text-orange-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">You're Halfway There!</h3>
              <p className="text-gray-600">Since you're reading this, get an <span className="font-bold text-orange-600">EXTRA BONUS</span>:</p>
            </div>
            
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-4 mb-6 border-2 border-orange-200">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-xl" />
                <div>
                  <div className="font-bold text-gray-900">Bonus: Cover Letter Template</div>
                  <div className="text-sm text-gray-600">FREE when you sign up now!</div>
                </div>
              </div>
            </div>
            
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowScrollPopup(false);
                document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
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
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faClock} className="text-orange-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Still Thinking?</h3>
              <p className="text-gray-600">Get <span className="font-bold text-orange-600">INSTANT ACCESS</span> in just 30 seconds:</p>
            </div>
            
            <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-4 mb-6 border-2 border-orange-200">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faRocket} className="text-orange-500 text-xl" />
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
                document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full bg-gradient-to-r from-orange-600 to-orange-500 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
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
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faGift} className="text-red-600 text-2xl" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Wait! Don't Miss Out</h3>
              <p className="text-gray-600">Get an <span className="font-bold text-red-600">EXCLUSIVE BONUS</span> when you sign up now:</p>
            </div>
            
            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-lg p-4 mb-6 border-2 border-red-200">
              <div className="flex items-center gap-3">
                <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-xl" />
                <div>
                  <div className="font-bold text-gray-900">Bonus: Cover Letter Template</div>
                  <div className="text-sm text-gray-600">Yours FREE if you sign up now!</div>
                </div>
              </div>
            </div>
            
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowExitPopup(false);
                document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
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
                  <div className="font-bold text-gray-900">Share Bonus: LinkedIn Profile Tips</div>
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
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faFileText} className="text-white text-sm" />
              </div>
              <span className="text-xl font-bold text-gray-900">RESUME.AI</span>
            </div>
            <div className="hidden md:flex gap-6 text-sm">
              <a href="#solution" className="text-gray-600 hover:text-gray-900">Solution</a>
              <a href="#testimonials" className="text-gray-600 hover:text-gray-900">Studies</a>
              <a href="#faq" className="text-gray-600 hover:text-gray-900">Help</a>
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
            <div className="inline-block bg-red-100 text-red-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              <FontAwesomeIcon icon={faGift} className="mr-2" />
              100% Free • No Credit Card Required
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight" style={{ fontFamily: 'serif' }}>
              The Resume That <span className="text-red-600">Ends the Silence</span>.
            </h1>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              Stop guessing. Start interviewing. Download the Harvard-proven resume template that turns applications into offers from the world's top companies.
            </p>
            
            {/* Key Benefits */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faCheck} className="text-green-600 text-sm" />
                </div>
                <span className="text-gray-700 font-medium">Harvard-approved framework that gets you interviews at top companies</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faCheck} className="text-green-600 text-sm" />
                </div>
                <span className="text-gray-700 font-medium">100% ATS-optimized to pass through applicant tracking systems</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faCheck} className="text-green-600 text-sm" />
                </div>
                <span className="text-gray-700 font-medium">Used successfully by applicants at Google, Apple, Amazon, and more</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <FontAwesomeIcon icon={faDownload} />
                Download For Free
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('testimonials')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="bg-pink-100 text-gray-800 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-pink-200 transition-colors border-2 border-pink-200"
              >
                See Our Brand
              </button>
            </div>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm text-gray-700 bg-green-50 px-4 py-2 rounded-lg">
                <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                <span className="font-semibold">Harvard Approved</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700 bg-green-50 px-4 py-2 rounded-lg">
                <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                <span className="font-semibold">ATS Optimized</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-red-500 via-pink-500 to-red-600 rounded-3xl p-8 md:p-12 shadow-2xl transform hover:scale-105 transition-transform">
              <div className="bg-white rounded-2xl shadow-xl p-8 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-100 rounded-full -mr-16 -mt-16 opacity-50"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-pink-100 rounded-full -ml-12 -mb-12 opacity-50"></div>
                
                {/* Main icon */}
                <div className="relative z-10">
                  <div className="w-24 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg transform rotate-3">
                    <FontAwesomeIcon icon={faFileText} className="text-white text-5xl" />
                  </div>
                  
                  {/* Badge elements */}
                  <div className="flex justify-center gap-3 mb-4">
                    <div className="bg-green-50 border-2 border-green-300 rounded-lg px-3 py-1.5">
                      <div className="text-xs font-bold text-green-700 flex items-center gap-1">
                        <FontAwesomeIcon icon={faCheck} className="text-xs" />
                        Harvard
                      </div>
                    </div>
                    <div className="bg-blue-50 border-2 border-blue-300 rounded-lg px-3 py-1.5">
                      <div className="text-xs font-bold text-blue-700 flex items-center gap-1">
                        <FontAwesomeIcon icon={faCheck} className="text-xs" />
                        ATS
                      </div>
                    </div>
                  </div>
                  
                  {/* Success indicator */}
                  <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-lg p-3 text-center">
                    <div className="text-sm font-bold text-white">Top Companies Trusted</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Does Your Resume Disappear Into a Black Hole?
              </h2>
              <p className="text-lg text-gray-700 mb-6">
                You spend hours crafting the perfect resume, only to hear... nothing. Most resumes get lost in Applicant Tracking Systems (ATS) before a human ever sees them. You need a template that's both machine-readable and human-impressive.
              </p>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                I Need a Change
              </button>
            </div>
            <div className="bg-gradient-to-br from-teal-600 to-teal-800 rounded-2xl p-8 text-center">
              <div className="text-6xl mb-4">🤖</div>
              <div className="text-white text-lg font-semibold">ATS System</div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8">
            <div className="text-6xl mb-4">🛣️</div>
                </div>
                <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              From Frustration to First Interview
            </h2>
            <p className="text-lg text-gray-700 mb-4">
              Stop wondering if your application even got read. Our template is engineered to pass ATS filters while still impressing recruiters. Get scheduled interviews, not silence.
            </p>
            <p className="text-lg text-gray-700 mb-6">
              Join thousands of students who've transformed their job search with this proven framework.
            </p>
            <button 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
            >
              Get My Interview
            </button>
                </div>
        </div>
      </section>

      {/* Mid-Page CTA Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-500 py-12 my-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Land Your Dream Job?
          </h2>
          <p className="text-xl text-red-100 mb-6">Join thousands who've transformed their job search</p>
          <button
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-white text-red-600 px-10 py-4 rounded-lg font-bold text-lg shadow-2xl hover:scale-110 transition-transform"
          >
            Get My Free Template Now →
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
                  We're so confident you'll love our template that we offer a <span className="font-bold text-green-600">100% satisfaction guarantee</span>. If you're not completely satisfied, we'll work with you until you are - no questions asked.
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
      <section className="bg-gradient-to-r from-red-600 via-red-500 to-pink-500 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <FontAwesomeIcon icon={faGift} className="text-2xl animate-bounce" />
            <h2 className="text-3xl md:text-4xl font-bold">Limited-Time Bonus Offer</h2>
            <FontAwesomeIcon icon={faGift} className="text-2xl animate-bounce" />
          </div>
          <p className="text-xl mb-6 opacity-95">Sign up in the next <span className="font-bold text-yellow-300">{formatTime(timeLeft)}</span> and get these EXCLUSIVE bonuses:</p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20">
              <FontAwesomeIcon icon={faFileText} className="text-3xl mb-3" />
              <h3 className="font-bold text-lg mb-2">Cover Letter Template</h3>
              <p className="text-sm opacity-90">Professional cover letter</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border-2 border-white/20">
              <FontAwesomeIcon icon={faChartLine} className="text-3xl mb-3" />
              <h3 className="font-bold text-lg mb-2">ATS Checker Guide</h3>
              <p className="text-sm opacity-90">Optimize for ATS systems</p>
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
              document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-white text-red-600 px-10 py-4 rounded-lg font-bold text-lg shadow-2xl hover:scale-110 transition-transform"
          >
            Claim My Bonuses Now →
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            The Template That Opens Doors
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We didn't just create a document. We engineered a key. By combining Harvard-proven communication strategies with insights from top tech recruiters, we built a template that makes an impact in seconds.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <FontAwesomeIcon icon={faCheck} className="text-green-600 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Harvard-Approved Framework</h3>
            <p className="text-gray-600">Structured for clarity and impact, following communication principles taught at Harvard.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <FontAwesomeIcon icon={faCheck} className="text-green-600 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Flawless ATS Navigation</h3>
            <p className="text-gray-600">Machine-readable structure ensures your resume passes through ATS filters every time.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md border border-gray-100">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <FontAwesomeIcon icon={faCheck} className="text-green-600 text-xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Recruiter Endorsed Design</h3>
            <p className="text-gray-600">Visual hierarchy guides the human eye, highlighting your achievements effectively.</p>
          </div>
        </div>

        <div className="text-center">
          <button 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Get the Template
          </button>
        </div>
      </section>

      {/* Education Certificates & Trust Badges */}
      <section className="bg-gradient-to-br from-pink-50 to-red-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-3">Certified & Trusted by Leading Companies & Institutions</h3>
            <p className="text-lg text-gray-600">This template is the secret weapon behind successful applications at top companies</p>
          </div>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4 mb-12">
            {['Google', 'Apple', 'Amazon', 'Microsoft', 'Meta', 'Netflix', 'Tesla', 'Uber'].map((company, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 shadow-md text-center border-2 border-gray-300 hover:border-red-400 transition-colors">
                <div className="text-xs font-bold text-gray-700">{company}</div>
              </div>
            ))}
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
                    color: 'red'
                  },
                  {
                    icon: faUniversity,
                    title: 'Harvard Approved',
                    subtitle: 'Communication Framework',
                    desc: 'Based on Harvard\'s proven communication methodologies',
                    color: 'red'
                  },
                  {
                    icon: faGraduationCap,
                    title: 'Top Tech Recruiters',
                    subtitle: 'Endorsed Design',
                    desc: 'Endorsed by recruiters from top tech companies',
                    color: 'red'
                  },
                  {
                    icon: faCertificate,
                    title: 'ATS Certified',
                    subtitle: 'Optimized Format',
                    desc: '100% ATS-compatible and optimized for all systems',
                    color: 'red'
                  }
                ].map((badge, idx) => (
                  <div key={idx} className="min-w-full flex-shrink-0 px-4">
                    <div className="bg-white rounded-2xl p-8 shadow-xl text-center border-4 border-red-400 transform hover:scale-105 transition-transform">
                      <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center shadow-lg">
                        <FontAwesomeIcon icon={badge.icon} className="text-white text-5xl" />
                      </div>
                      <div className="border-t-2 border-b-2 border-red-300 py-4 mb-4">
                        <div className="text-2xl font-bold text-gray-900 mb-2">{badge.title}</div>
                        <div className="text-sm font-semibold text-red-600 uppercase tracking-wider">{badge.subtitle}</div>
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
                    trustBadgeIndex === idx ? 'bg-red-600 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          
          {/* Static Grid for Desktop (fallback) */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 hidden md:grid">
          </div>
          
          {/* Additional Trust Badge */}
          <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-red-300 text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-3">
              <FontAwesomeIcon icon={faShield} className="text-green-600 text-2xl" />
              <span className="text-lg font-bold text-gray-900">Verified & Trusted by Top Companies</span>
            </div>
            <p className="text-sm text-gray-600">This template has been used successfully by applicants at Google, Apple, Amazon, Microsoft, and more</p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">This Isn't Theory: This Is Real Life</h2>
          <p className="text-lg text-gray-600">See how a simple document changed to life-changing career moves.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-pink-50 rounded-xl p-6 shadow-md border border-pink-200">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <p className="text-gray-700 mb-4 italic">
              "I went from zero interviews to three callbacks in one week. This template actually works!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-200 rounded-full flex items-center justify-center">
                <span className="text-pink-700 font-bold">SL</span>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Sarah L.</div>
                <div className="text-sm text-gray-600">Sales Product Manager</div>
              </div>
            </div>
          </div>

          <div className="bg-pink-50 rounded-xl p-6 shadow-md border border-pink-200">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <p className="text-gray-700 mb-4 italic">
              "Got a raise and multiple interviews. The ATS optimization is real."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-200 rounded-full flex items-center justify-center">
                <span className="text-pink-700 font-bold">SL</span>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Steven L.</div>
                <div className="text-sm text-gray-600">Software Engineer</div>
              </div>
            </div>
          </div>

          <div className="bg-pink-50 rounded-xl p-6 shadow-md border border-pink-200">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <FontAwesomeIcon key={i} icon={faStar} className="text-yellow-400 text-sm" />
              ))}
            </div>
            <p className="text-gray-700 mb-4 italic">
              "Landed my dream role at a top company. This template is worth its weight in gold."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-pink-200 rounded-full flex items-center justify-center">
                <span className="text-pink-700 font-bold">MP</span>
              </div>
              <div>
                <div className="font-semibold text-gray-900">Maria P.</div>
                <div className="text-sm text-gray-600">UI Designer</div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Read My Story
          </button>
        </div>
      </section>

      {/* Urgency Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Your Free Access is Limited</h2>
          <p className="text-xl text-gray-300 mb-8">
            To ensure we can provide the best support, we're limiting free downloads. Secure your copy before they're all gone and the price goes up.
          </p>
          
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Downloads Claimed</span>
              <span className="text-sm font-semibold">1,450 / 5,000</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3 mb-4">
              <div className="bg-green-600 h-3 rounded-full" style={{ width: '29%' }}></div>
            </div>
          </div>

          <button 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Claim My Template Now
          </button>
        </div>
      </section>

      {/* Value Calculator Widget */}
      <section className="bg-gradient-to-br from-red-50 via-white to-pink-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-red-400">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-2">
                <FontAwesomeIcon icon={faCalculator} className="text-red-600" />
                Calculate Your Package
              </h3>
              <p className="text-gray-600">See exactly what you're getting for FREE</p>
            </div>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-red-50 rounded-lg p-4 border-2 border-red-200">
                <div className="text-sm text-gray-600 mb-1">Base Package</div>
                <div className="text-2xl font-bold text-red-600">Resume Template</div>
                <div className="text-xs text-gray-500">Harvard-Approved</div>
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
              <div className="inline-block bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-lg font-bold text-lg">
                <FontAwesomeIcon icon={faGift} className="mr-2" />
                Get Everything Today!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Stacking Section */}
      <section className="bg-gradient-to-br from-red-50 via-white to-pink-50 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Get - Yours FREE Today
            </h2>
            <p className="text-lg text-gray-600">Here's exactly what you'll receive when you claim your spot</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-red-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faFileText} className="text-red-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Harvard-Approved Resume Template</h3>
                  <p className="text-gray-600 text-sm">Professional template that passes ATS systems and impresses recruiters</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-pink-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faTrophy} className="text-pink-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">ATS Optimization Guide</h3>
                  <p className="text-gray-600 text-sm">Complete guide to making your resume ATS-friendly and getting past filters</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-red-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faHandshake} className="text-red-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Interview Preparation Tips</h3>
                  <p className="text-gray-600 text-sm">Proven strategies from top tech recruiters on acing interviews</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg border-2 border-pink-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FontAwesomeIcon icon={faStar} className="text-pink-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">Bonus: Cover Letter Template</h3>
                  <p className="text-gray-600 text-sm">Professional cover letter template that complements your resume</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-6 text-center text-white">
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
            <p className="text-lg text-gray-600 mb-6">What happens when you use our template vs. a generic resume</p>
            
            {/* Comparison Slider */}
            <div className="max-w-md mx-auto mb-8">
              <div className="relative bg-gray-200 rounded-full h-12 flex items-center">
                <div 
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-500 to-pink-500 rounded-full transition-all duration-300"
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
                  <span className="text-white font-bold text-sm">With Template</span>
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
                <h3 className="text-2xl font-bold text-gray-900">Without Our Template</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faXmark} className="text-red-500 mt-1" />
                  <span className="text-gray-700">Resume gets rejected by ATS before human sees it</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faXmark} className="text-red-500 mt-1" />
                  <span className="text-gray-700">Spend hours formatting with no results</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faXmark} className="text-red-500 mt-1" />
                  <span className="text-gray-700">Low response rate (5-10%)</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faXmark} className="text-red-500 mt-1" />
                  <span className="text-gray-700">Miss opportunities at top companies</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-green-50 rounded-xl p-8 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <FontAwesomeIcon icon={faCheck} className="text-white text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">With Our Template</h3>
              </div>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <span className="text-gray-700">Resume passes ATS and reaches recruiters</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <span className="text-gray-700">Professional format ready in minutes</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <span className="text-gray-700">Higher response rate (40%+) with proven framework</span>
                </li>
                <li className="flex items-start gap-3">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500 mt-1" />
                  <span className="text-gray-700">Get interviews at Google, Apple, Amazon, and more</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Email Capture Form */}
      <section id="resume-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gradient-to-br from-white to-red-50 rounded-2xl shadow-2xl p-8 md:p-10 border-4 border-red-400 relative animate-pulse-glow">
          {/* Trust Badge on Form */}
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2 rounded-full shadow-lg flex items-center gap-2 z-10">
            <FontAwesomeIcon icon={faCertificate} />
            <span className="text-sm font-bold">Harvard & ATS Certified</span>
          </div>
          
          {/* Scarcity Indicator */}
          <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
            ⚡ Only {spotsLeft} Spots Left!
          </div>
          
          <div className="text-center mb-8 pt-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Get Your Free Resume Template</h2>
            <p className="text-lg text-gray-600 mb-4">Download starts immediately</p>
            
            {/* Countdown Timer in Form */}
            <div className="bg-red-100 border-2 border-red-300 rounded-lg p-4 mb-4 inline-block">
              <div className="flex items-center gap-2 text-red-700">
                <FontAwesomeIcon icon={faClock} />
                <span className="font-semibold">Time Remaining:</span>
                <span className="font-mono font-bold text-lg">{formatTime(timeLeft)}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-green-50 px-3 py-1.5 rounded-full">
                <FontAwesomeIcon icon={faCheck} className="text-green-500" />
                <span className="font-semibold">NACAC 2024 Featured</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-blue-50 px-3 py-1.5 rounded-full">
                <FontAwesomeIcon icon={faCheck} className="text-blue-500" />
                <span className="font-semibold">Top Companies Trusted</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 bg-purple-50 px-3 py-1.5 rounded-full">
                <FontAwesomeIcon icon={faStar} className="text-purple-500" />
                <span className="font-semibold">Harvard Approved</span>
              </div>
            </div>
          </div>

          {/* Form Progress Indicator */}
          {formProgress > 0 && (
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Form Progress</span>
                <span className="text-sm font-bold text-red-600">{Math.round(formProgress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-gradient-to-r from-red-500 to-red-600 h-2.5 rounded-full transition-all duration-500"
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
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Enter your email address
                {emailValid === true && <span className="ml-2 text-green-600"><FontAwesomeIcon icon={faCheck} className="text-sm" /></span>}
                {emailValid === false && formData.email && <span className="ml-2 text-red-600"><FontAwesomeIcon icon={faXmark} className="text-sm" /></span>}
              </label>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleInputChange}
                  onFocus={() => {
                    setIsFormFocused(true);
                    setShowScrollPopup(false);
                    setShowTimePopup(false);
                    setShowExitPopup(false);
                  }}
                  onBlur={() => setTimeout(() => setIsFormFocused(false), 200)}
                  className={`flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition ${
                    emailValid === true ? 'border-green-500 bg-green-50' : 
                    emailValid === false && formData.email ? 'border-red-500 bg-red-50' : 
                    'border-gray-300 focus:border-red-500'
                  }`}
                  required 
                />
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Sending...' : 'Send Me the Template'}
                </button>
              </div>
              {emailValid === false && formData.email && (
                <p className="text-xs text-red-600 mt-1">Please enter a valid email address</p>
              )}
              {emailValid === true && (
                <p className="text-xs text-green-600 mt-1">✓ Valid email address</p>
              )}
            </div>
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" 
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
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" 
                  required 
                />
                </div>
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
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" 
                required 
                minLength={6} 
                placeholder="Minimum 6 characters" 
              />
                <p className="text-xs text-gray-500 mt-1">Password must be at least 6 characters long</p>
              </div>
            <div className="grid md:grid-cols-2 gap-4">
                <div>
                <label htmlFor="studentLevel" className="block text-sm font-medium text-gray-700 mb-1">Student Level</label>
                <select 
                  id="studentLevel" 
                  name="studentLevel" 
                  value={formData.studentLevel} 
                  onChange={handleInputChange}
                  onFocus={() => {
                    setIsFormFocused(true);
                    setShowScrollPopup(false);
                    setShowTimePopup(false);
                    setShowExitPopup(false);
                  }}
                  onBlur={() => setTimeout(() => setIsFormFocused(false), 200)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition bg-white text-gray-900" 
                  required
                >
                  <option value="" disabled>Select level</option>
                  <option value="high-school-freshman">High School Freshman</option>
                  <option value="high-school-sophomore">High School Sophomore</option>
                  <option value="high-school-junior">High School Junior</option>
                  <option value="high-school-senior">High School Senior</option>
                  <option value="college-freshman">College Freshman</option>
                  <option value="college-sophomore">College Sophomore</option>
                  <option value="college-junior">College Junior</option>
                  <option value="college-senior">College Senior</option>
                  <option value="graduate-student">Graduate Student</option>
                  </select>
                </div>
                <div>
                <label htmlFor="schoolUniversity" className="block text-sm font-medium text-gray-700 mb-1">High School/University</label>
                <input 
                  type="text" 
                  id="schoolUniversity" 
                  name="schoolUniversity" 
                  value={formData.schoolUniversity} 
                  onChange={handleInputChange}
                  onFocus={() => {
                    setIsFormFocused(true);
                    setShowScrollPopup(false);
                    setShowTimePopup(false);
                    setShowExitPopup(false);
                  }}
                  onBlur={() => setTimeout(() => setIsFormFocused(false), 200)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" 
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
                  Send Me the Template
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

      {/* Sticky Floating CTA */}
      {/* Enhanced Mobile Sticky CTA */}
      {showStickyCTA && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-red-400 shadow-2xl z-[60] p-3 md:hidden">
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
                document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="flex-1 bg-gradient-to-r from-red-600 to-red-500 text-white py-3 rounded-lg font-bold text-base shadow-lg flex items-center justify-center gap-2 animate-pulse"
            >
              <FontAwesomeIcon icon={faDownload} />
              Get Free Template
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
              document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-gradient-to-r from-red-600 to-red-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-2xl flex items-center gap-3 hover:scale-110 transition-transform animate-bounce"
          >
            <FontAwesomeIcon icon={faDownload} />
            <span>Get Template</span>
            <FontAwesomeIcon icon={faArrowUp} />
          </button>
      </div>
      )}

      {/* FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Your Questions, Answered</h2>
        <div className="space-y-4">
          {[
            { q: "Is this template really free?", a: "Yes! The template is completely free. No credit card required, no hidden fees." },
            { q: "What format is the template in?", a: "You'll receive the template in both PDF and editable Word document formats." },
            { q: "Will this work for my industry?", a: "Yes! The template is designed to work across all industries and is ATS-optimized for maximum compatibility." },
            { q: "What if I'm not happy?", a: "We're confident you'll love it, but if you have any issues, reach out to our support team." }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 shadow-md border border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">{faq.q}</h3>
                <FontAwesomeIcon icon={faCheck} className="text-red-600" />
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
              <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center">
                <FontAwesomeIcon icon={faFileText} className="text-white text-sm" />
              </div>
              <span className="text-xl font-bold">RESUME.AI</span>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="hover:text-red-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-red-400 transition-colors">Privacy Policy</a>
            </div>
          </div>
          <div className="mt-6 text-center text-sm text-gray-400">
            © 2023 RESUME.AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default ResumeTemplate;
