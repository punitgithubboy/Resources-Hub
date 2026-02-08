import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBolt, faFileLines, faBuilding, faEnvelope, faFileText, faClipboardList
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from './hooks/use-auth';

function App() {
  const { isAuthenticated, loading } = useAuth();

  const handleResourceClick = (e, path) => {
    if (loading) {
      e.preventDefault();
      return;
    }
    if (!isAuthenticated) {
      e.preventDefault();
      const returnUrl = window.location.origin + path;
      window.location.href = `https://www.findmyorbit.com/sign-up?redirect_to=${encodeURIComponent(returnUrl)}`;
    }
  };

  const resources = [
    {
      id: 'ai-prompts',
      title: 'Get AI Prompts',
      icon: faBolt,
      variant: 'primary',
      path: '/ai-prompts'
    },
    {
      id: 'essay-brainstorm',
      title: '50 Essay Brainstorm Cards',
      icon: faFileLines,
      variant: 'secondary',
      path: '/essay-brainstorm'
    },
    {
      id: 'scholarship-hunter',
      title: 'Scholarship Hunter',
      icon: faBuilding,
      variant: 'secondary',
      path: '/scholarship-hunter'
    },
    {
      id: 'cold-emails',
      title: 'Cold Emails',
      icon: faEnvelope,
      variant: 'secondary',
      path: '/cold-emails'
    },
    {
      id: 'resume-template',
      title: 'Resume Template',
      icon: faFileText,
      variant: 'secondary',
      path: '/resume-template'
    },
    {
      id: 'intern-list',
      title: '50 Intern List',
      icon: faClipboardList,
      variant: 'secondary',
      path: '/intern-list'
    }
  ];

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 md:p-8">
      {/* Main Gradient Card */}
      <div className="w-full max-w-6xl rounded-3xl bg-gradient-to-b from-emerald-50 via-emerald-50/80 to-emerald-100/60 shadow-xl p-8 md:p-12 lg:p-16">
        {/* Content Container */}
        <div className="text-center">
          {/* RESOURCES HUB Badge */}
          <div className="inline-block bg-emerald-500 text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider mb-10">
            Resources Hub
          </div>

          {/* Main Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-5 leading-tight max-w-4xl mx-auto">
            Save Hours Every Week With Ready‑to‑Use Tools
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg lg:text-xl text-gray-600 mb-14 max-w-2xl mx-auto">
            Pick a resource to get instant access.
          </p>

          {/* Resource Buttons */}
          <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
            {resources.map((resource) => (
              <Link
                key={resource.id}
                to={resource.path}
                onClick={(e) => handleResourceClick(e, resource.path)}
                className={`
                  rounded-xl p-6 md:p-7 font-semibold text-base md:text-lg transition-all duration-200
                  flex items-center justify-center gap-3 min-h-[80px]
                  ${resource.variant === 'primary'
                    ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                    : 'bg-white text-emerald-500 border-2 border-emerald-500 hover:bg-emerald-50 shadow-sm hover:shadow-md transform hover:-translate-y-0.5'
                  }
                `}
              >
                <FontAwesomeIcon
                  icon={resource.icon}
                  className={`text-xl ${resource.variant === 'primary' ? 'text-white' : 'text-emerald-500'}`}
                />
                <span className="whitespace-nowrap">{resource.title}</span>
              </Link>
            ))}
          </div>

          {/* Footer */}
          <footer className="pt-8 border-t border-gray-300">
            <p className="text-sm text-gray-500">© 2025 Find My Orbit</p>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
