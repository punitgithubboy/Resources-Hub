import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBolt, faDownload, faXmark, faCheck, faBrain, faRocket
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleFormSubmit(formData, 'ai-prompts', setSubmitMessage, setIsSubmitting);
    
    if (success) {
      // Reset form after successful submission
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

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <FontAwesomeIcon icon={faXmark} className="rotate-45" />
          <span>Back to Resources</span>
        </Link>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Side - Marketing Content */}
          <div className="space-y-6 flex flex-col justify-center">
            <div className="inline-block bg-emerald-500 text-white px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-center">
              FEATURED AT NACAC CONFERENCE 2024
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Stop Wasting Hours on Admin Work. <span className="text-emerald-500">Get 100 AI Prompts That Actually Work.</span>
            </h1>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              School counselors are using these prompts to slash admin time and focus on students. Get yours free in 30 seconds.
            </p>
            
            <div className="flex flex-row gap-3">
              <div className="bg-white rounded-xl p-3 flex items-center gap-2 shadow-sm border border-gray-100">
                <FontAwesomeIcon icon={faBolt} className="text-emerald-500" />
                <span className="text-xs font-semibold text-gray-800">Save 5+ hours weekly</span>
              </div>
              <div className="bg-white rounded-xl p-3 flex items-center gap-2 shadow-sm border border-gray-100">
                <FontAwesomeIcon icon={faBrain} className="text-emerald-500" />
                <span className="text-xs font-semibold text-gray-800">Works with ChatGPT & AI tools</span>
              </div>
              <div className="bg-white rounded-xl p-3 flex items-center gap-2 shadow-sm border border-gray-100">
                <FontAwesomeIcon icon={faRocket} className="text-emerald-500" />
                <span className="text-xs font-semibold text-gray-800">Ready to copy & paste</span>
              </div>
            </div>
            
            <button 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('ai-prompts-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full bg-emerald-500 text-white px-6 py-3.5 rounded-lg font-semibold hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2"
            >
              <FontAwesomeIcon icon={faDownload} />
              Get Free AI Prompts Now
            </button>
          </div>

          {/* Right Side - Form */}
          <div id="ai-prompts-form" className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Get Your Free AI Prompts</h2>
            <p className="text-gray-600 mb-5 text-sm">Download starts immediately</p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    name="firstName" 
                    value={formData.firstName} 
                    onChange={handleInputChange} 
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" 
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
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" 
                    required 
                  />
                </div>
              </div>
              <div>
                <label htmlFor="workEmail" className="block text-sm font-medium text-gray-700 mb-1">Work email</label>
                <input 
                  type="email" 
                  id="workEmail" 
                  name="workEmail" 
                  value={formData.workEmail} 
                  onChange={handleInputChange} 
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" 
                  required 
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Create Password</label>
                <input 
                  type="password" 
                  id="password" 
                  name="password" 
                  value={formData.password} 
                  onChange={handleInputChange} 
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" 
                  required 
                  minLength={6} 
                  placeholder="Minimum 6 characters" 
                />
                <p className="text-xs text-gray-500 mt-1">Password must be at least 6 characters long</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Your role</label>
                  <select 
                    id="role" 
                    name="role" 
                    value={formData.role} 
                    onChange={handleInputChange} 
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition bg-white text-gray-900 appearance-none cursor-pointer" 
                    required
                  >
                    <option value="" disabled>Select your role</option>
                    <option value="college-counselor">College Counselor</option>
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
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition" 
                    required 
                  />
                </div>
              </div>
              {submitMessage.text && (
                <div className={`p-3 rounded-lg text-sm ${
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
                className="w-full bg-emerald-500 text-white py-3.5 rounded-lg font-semibold text-lg hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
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
              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500" />
                  <span>100% Free</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500" />
                  <span>Instant Access</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500" />
                  <span>No Spam</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIPrompts;

