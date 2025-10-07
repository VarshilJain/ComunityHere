
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import RecruitmentPage from './pages/RecruitmentPage';
import PollsPage from './pages/PollsPage';
import LeaderboardPage from './pages/LeaderboardPage';
import ContactPage from './pages/ContactPage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen text-gray-800">
      <div className="bg-gradient-to-r from-brand-600 to-brand-700 text-white">
        <div className="container mx-auto px-6">
          <Header />
        </div>
      </div>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/registration" element={<RecruitmentPage />} />
          <Route path="/polls" element={<PollsPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <footer className="mt-16">
        <div className="container mx-auto px-6 py-12">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-brand-100">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm text-gray-600">© {new Date().getFullYear()} ComunityHere. Built for campus communities.</p>
              <div className="text-sm text-gray-500">Made with ❤️ for students</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
