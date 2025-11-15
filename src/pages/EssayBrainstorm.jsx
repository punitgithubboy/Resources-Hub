import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faFilePowerpoint, faFolder, faLightbulb, faUsers, faPencil, 
  faDownload, faShield, faCheck, faBolt, faXmark
} from '@fortawesome/free-solid-svg-icons';
import { handleFormSubmit } from '../lib/formUtils';

function EssayBrainstorm() {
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await handleFormSubmit(formData, 'essay', setSubmitMessage, setIsSubmitting);
    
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
            <div className="inline-block bg-purple-600 text-white px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-center">
              <FontAwesomeIcon icon={faFilePowerpoint} className="text-xs" />
              <span>COMPLETE POWERPOINT TEMPLATE</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Stop Staring at Blank Pages. <span className="text-purple-600">Brainstorm & Structure Essays Visually.</span>
            </h1>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              Our proven PowerPoint system helps students generate powerful ideas for college application essays. Get 50 idea generation cards that kickstart your college essay brainstorming journey.
            </p>
            
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-purple-100 rounded-xl p-3 flex items-center gap-2">
                <FontAwesomeIcon icon={faFolder} className="text-purple-600" />
                <span className="text-xs font-semibold text-gray-800">50 idea generation cards</span>
              </div>
              <div className="bg-purple-100 rounded-xl p-3 flex items-center gap-2">
                <FontAwesomeIcon icon={faLightbulb} className="text-purple-600" />
                <span className="text-xs font-semibold text-gray-800">College application focused</span>
              </div>
              <div className="bg-purple-100 rounded-xl p-3 flex items-center gap-2">
                <FontAwesomeIcon icon={faUsers} className="text-purple-600" />
                <span className="text-xs font-semibold text-gray-800">Proven brainstorming system</span>
              </div>
              <div className="bg-purple-100 rounded-xl p-3 flex items-center gap-2">
                <FontAwesomeIcon icon={faPencil} className="text-purple-600" />
                <span className="text-xs font-semibold text-gray-800">Editable PowerPoint format</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-1">Get Your 50 College Essay Brainstorm Cards</h2>
            <p className="text-gray-600 mb-5 text-sm">Download starts immediately</p>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First name</label>
                  <input type="text" id="firstName" name="firstName" value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" required />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last name</label>
                  <input type="text" id="lastName" name="lastName" value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" required />
                </div>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Your email</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" required />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Create Password</label>
                <input type="password" id="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" required minLength={6} placeholder="Minimum 6 characters" />
                <p className="text-xs text-gray-500 mt-1">Password must be at least 6 characters long</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="studentLevel" className="block text-sm font-medium text-gray-700 mb-1">Student Level</label>
                  <select id="studentLevel" name="studentLevel" value={formData.studentLevel} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition bg-white text-gray-900" required>
                    <option value="">Select level</option>
                    <option value="middle-school">Middle School</option>
                    <option value="high-school-freshman">High School Freshman</option>
                    <option value="high-school-sophomore">High School Sophomore</option>
                    <option value="high-school-junior">High School Junior</option>
                    <option value="high-school-senior">High School Senior</option>
                    <option value="college-freshman">College Freshman</option>
                    <option value="college-sophomore">College Sophomore</option>
                    <option value="college-junior">College Junior</option>
                    <option value="college-senior">College Senior</option>
                    <option value="graduate-student">Graduate Student</option>
                    <option value="parent-guardian">Parent/Guardian</option>
                    <option value="teacher-educator">Teacher/Educator</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="schoolUniversity" className="block text-sm font-medium text-gray-700 mb-1">High School/University</label>
                  <input type="text" id="schoolUniversity" name="schoolUniversity" value={formData.schoolUniversity} onChange={handleInputChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition" required />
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
                className="w-full bg-purple-600 text-white py-3.5 rounded-lg font-semibold text-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faDownload} />
                    Download Free Template
                  </>
                )}
              </button>
              <div className="space-y-2 pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faCheck} className="text-green-500" />
                  <span>Instant PowerPoint download</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faShield} className="text-green-500" />
                  <span>100% free, fully editable</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <FontAwesomeIcon icon={faBolt} className="text-green-500" />
                  <span>Ready to use immediately</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EssayBrainstorm;

