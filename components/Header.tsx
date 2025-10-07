
import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { HomeIcon, CalendarDaysIcon, ClipboardDocumentListIcon, ChartBarIcon, TrophyIcon, EnvelopeIcon, UserCircleIcon, BuildingLibraryIcon, MagnifyingGlassIcon } from './Icons';

const Header: React.FC = () => {
  const navLinks = [
    { name: 'Home', path: '/', icon: <HomeIcon /> },
    { name: 'Events', path: '/events', icon: <CalendarDaysIcon /> },
    { name: 'Registration', path: '/registration', icon: <ClipboardDocumentListIcon /> },
    { name: 'Polls', path: '/polls', icon: <ChartBarIcon /> },
    { name: 'Leaderboard', path: '/leaderboard', icon: <TrophyIcon /> },
    { name: 'Contact', path: '/contact', icon: <EnvelopeIcon /> },
  ];

  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <BuildingLibraryIcon className="text-white h-6 w-6" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">ComunityHere</span>
          </Link>

          <div className="hidden md:flex items-center gap-2 flex-1 max-w-xl mx-6">
            <div className="relative w-full">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70" />
              <input
                placeholder="Search events, committees, polls..."
                className="w-full pl-10 pr-3 py-2 rounded-lg bg-white/20 placeholder-white/70 text-white outline-none focus:ring-2 focus:ring-white/40"
              />
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'text-white/90 hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                {link.icon}
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full text-white/90 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/40">
              <UserCircleIcon />
            </button>
            <button className="md:hidden p-2 rounded-lg text-white/90 hover:bg-white/10" onClick={() => setMobileOpen((v) => !v)} aria-label="Open menu">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white text-gray-800 rounded-b-2xl shadow-xl">
          <div className="p-4 border-t border-white/20">
            <div className="relative mb-3">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input placeholder="Search..." className="w-full pl-10 pr-3 py-2 rounded-lg bg-gray-100 outline-none" />
            </div>
            <div className="flex flex-col">
              {navLinks.map(link => (
                <NavLink key={link.name} to={link.path} className={({ isActive }) => `flex items-center gap-3 px-3 py-3 rounded-lg ${isActive ? 'bg-brand-50 text-brand-700' : 'hover:bg-gray-50'}`} onClick={() => setMobileOpen(false)}>
                  <span className="text-brand-600">{link.icon}</span>
                  <span className="font-medium">{link.name}</span>
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
