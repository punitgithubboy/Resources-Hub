import { Link } from 'react-router-dom';
import { useAuth } from './hooks/use-auth';
import { useAttribution } from './hooks/use-attribution';
import {
  Zap,
  FileText,
  Building2,
  Mail,
  FileCheck,
  ListCheck,
  ArrowRight
} from 'lucide-react';

function App() {
  // Initialize attribution tracking
  useAttribution();

  const { isAuthenticated, loading } = useAuth();

  const handleResourceClick = (e, path) => {
    // Logic moved to individual pages
  };

  const resources = [
    {
      id: 'ai-prompts',
      title: 'Get AI Prompts',
      description: 'Supercharge your essays with curated AI prompts.',
      icon: Zap,
      path: '/ai-prompts',
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10',
      cardBg: 'bg-yellow-50/50'
    },
    {
      id: 'essay-brainstorm',
      title: '50 Essay Brainstorm Cards',
      description: 'Unlock creativity with our brainstorming deck.',
      icon: FileText,
      path: '/essay-brainstorm',
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
      cardBg: 'bg-purple-50/50'
    },
    {
      id: 'scholarship-hunter',
      title: 'Scholarship Hunter',
      description: 'Find and track scholarships tailored to you.',
      icon: Building2,
      path: '/scholarship-hunter',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10',
      cardBg: 'bg-blue-50/50'
    },
    {
      id: 'cold-emails',
      title: 'Cold Emails',
      description: 'Templates for reaching out to admissions officers.',
      icon: Mail,
      path: '/cold-emails',
      color: 'text-cyan-500',
      bg: 'bg-cyan-500/10',
      cardBg: 'bg-cyan-50/50'
    },
    {
      id: 'resume-template',
      title: 'Resume Template',
      description: 'Stand out with our ivy-league approved format.',
      icon: FileCheck,
      path: '/resume-template',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      cardBg: 'bg-emerald-50/50'
    },
    {
      id: 'intern-list',
      title: '50 Intern List',
      description: 'Curated list of top internships for high schoolers.',
      icon: ListCheck,
      path: '/intern-list',
      color: 'text-orange-500',
      bg: 'bg-orange-500/10',
      cardBg: 'bg-orange-50/50'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] relative overflow-hidden font-inter">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-200/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-blue-200/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center justify-center px-3 py-1 mb-6 rounded-full bg-white/50 border border-white/60 backdrop-blur-sm shadow-sm">
            <span className="text-sm font-medium text-gray-600 tracking-tight">Resources Hub</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium text-[#11111A] tracking-[-0.02em] leading-[1.1] mb-6 font-instrument-sans">
            Save Hours Every Week With <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Ready‑to‑Use Tools</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-600 font-inter leading-relaxed max-w-2xl mx-auto">
            Everything you need to streamline your college application journey, all in one place.
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {resources.map((resource) => (
            <Link
              key={resource.id}
              to={resource.path}
              onClick={(e) => handleResourceClick(e, resource.path)}
              // To Revert: remove ${resource.cardBg} and replace with bg-white/60
              // Added shadow-sm border-white/60 for better separation
              className={`group relative ${resource.cardBg} backdrop-blur-md border border-white/60 shadow-sm rounded-2xl p-8 hover:bg-white/80 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/5 hover:-translate-y-1`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${resource.bg} ${resource.color} group-hover:scale-110 transition-transform duration-300`}>
                <resource.icon size={24} strokeWidth={2} />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3 font-instrument-sans tracking-tight">
                {resource.title}
              </h3>

              <p className="text-gray-600 font-inter leading-relaxed mb-6">
                {resource.description}
              </p>

              <div className="flex items-center text-sm font-medium text-gray-900 group-hover:text-purple-600 transition-colors">
                Access Resource
                <ArrowRight size={16} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
