import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App.jsx';
import AIPrompts from './pages/AIPrompts.jsx';
import EssayBrainstorm from './pages/EssayBrainstorm.jsx';
import ScholarshipHunter from './pages/ScholarshipHunter.jsx';
import ColdEmails from './pages/ColdEmails.jsx';
import ResumeTemplate from './pages/ResumeTemplate.jsx';
import InternList from './pages/InternList.jsx';
import Admin from './pages/Admin.jsx';
import Layout from './components/Layout.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/ai-prompts" element={<AIPrompts />} />
          <Route path="/essay-brainstorm" element={<EssayBrainstorm />} />
          <Route path="/scholarship-hunter" element={<ScholarshipHunter />} />
          <Route path="/cold-emails" element={<ColdEmails />} />
          <Route path="/resume-template" element={<ResumeTemplate />} />
          <Route path="/intern-list" element={<InternList />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  </React.StrictMode>
);
