import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload, faCheck, faXmark } from '@fortawesome/free-solid-svg-icons';
import { handleFormSubmit } from '../lib/formUtils';

function ResumeTemplate() {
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
    const success = await handleFormSubmit(formData, 'resume', setSubmitMessage, setIsSubmitting);
    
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

  return (
    <div className="min-h-screen bg-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <FontAwesomeIcon icon={faXmark} className="rotate-45" />
          <span>Back to Resources</span>
        </Link>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6 flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight" style={{ fontFamily: 'serif' }}>
              The Resume That Ends the Silence.
            </h1>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Stop guessing. Start interviewing. Download the Harvard-proven resume template that turns applications into offers from the world's top companies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('resume-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
              >
                Download for Free
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="bg-stone-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-stone-300 transition-colors"
              >
                See the Proof
              </button>
            </div>
            
            <div className="flex flex-col gap-2 pt-2">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                <span className="font-semibold">Harvard-Approved</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <FontAwesomeIcon icon={faCheck} className="text-green-600" />
                <span className="font-semibold">ATS-Optimized</span>
              </div>
            </div>
          </div>

          <div id="resume-form" className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Get Your Free Resume Template</h2>
            <p className="text-gray-600 mb-5 text-sm">Download starts immediately</p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                  <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" required />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                  <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" required />
                </div>
              </div>
              <div>
                <label htmlFor="workEmail" className="block text-sm font-medium text-gray-700 mb-1">Work email</label>
                <input type="email" id="workEmail" name="workEmail" value={formData.workEmail} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" required />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Create Password</label>
                <input type="password" id="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" required minLength={6} placeholder="Minimum 6 characters" />
                <p className="text-xs text-gray-500 mt-1">Password must be at least 6 characters long</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Your role</label>
                  <select id="role" name="role" value={formData.role} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition bg-white" required>
                    <option value="">Select your role</option>
                    <option value="school-counselor">School Counselor</option>
                    <option value="college-counselor">College Counselor</option>
                    <option value="guidance-counselor">Guidance Counselor</option>
                    <option value="student">Student</option>
                    <option value="administrator">Administrator</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="schoolName" className="block text-sm font-medium text-gray-700 mb-1">High School/University</label>
                  <input type="text" id="schoolName" name="schoolName" value={formData.schoolName} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition" required />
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
                className="w-full bg-red-600 text-white py-3.5 rounded-lg font-semibold text-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faDownload} />
                    Download for Free
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ResumeTemplate;

