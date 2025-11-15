import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload, faGraduationCap, faArrowRight, faXmark } from '@fortawesome/free-solid-svg-icons';
import { handleFormSubmit } from '../lib/formUtils';

function InternList() {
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
    const success = await handleFormSubmit(formData, 'intern-list', setSubmitMessage, setIsSubmitting);
    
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
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Boost Your College Admission Chances — With Internships That Get You Noticed.
            </h1>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Get a free, curated list of 50 impactful internships designed to make your college applications stand out and help you earn money.
            </p>
            
            <div className="flex flex-col gap-3">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('intern-list-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2"
              >
                <FontAwesomeIcon icon={faGraduationCap} />
                Get My Free Internship List
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                }}
                className="text-blue-600 hover:text-blue-700 transition-colors flex items-center gap-2 text-sm font-medium"
              >
                See How It Works
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
          </div>

          <div id="intern-list-form" className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Get Your Free 50 Internship List</h2>
            <p className="text-gray-600 mb-5 text-sm">Download starts immediately</p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                  <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" required />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                  <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" required />
                </div>
              </div>
              <div>
                <label htmlFor="workEmail" className="block text-sm font-medium text-gray-700 mb-1">Work email</label>
                <input type="email" id="workEmail" name="workEmail" value={formData.workEmail} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" required />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Create Password</label>
                <input type="password" id="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" required minLength={6} placeholder="Minimum 6 characters" />
                <p className="text-xs text-gray-500 mt-1">Password must be at least 6 characters long</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">Your role</label>
                  <select id="role" name="role" value={formData.role} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition bg-white" required>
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
                  <input type="text" id="schoolName" name="schoolName" value={formData.schoolName} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition" required />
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
                className="w-full bg-orange-600 text-white py-3.5 rounded-lg font-semibold text-lg hover:bg-orange-700 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faGraduationCap} />
                    Get My Free Internship List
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

export default InternList;

