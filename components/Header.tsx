
import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { HomeIcon, CalendarDaysIcon, ClipboardDocumentListIcon, ChartBarIcon, TrophyIcon, EnvelopeIcon, UserCircleIcon, BuildingLibraryIcon } from './Icons';

const Header: React.FC = () => {
  const navLinks = [
    { name: 'Home', path: '/', icon: <HomeIcon /> },
    { name: 'Events', path: '/events', icon: <CalendarDaysIcon /> },
    { name: 'Registration', path: '/registration', icon: <ClipboardDocumentListIcon /> },
    { name: 'Polls', path: '/polls', icon: <ChartBarIcon /> },
    { name: 'Leaderboard', path: '/leaderboard', icon: <TrophyIcon /> },
    { name: 'Contact', path: '/contact', icon: <EnvelopeIcon /> },
  ];

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-cyan-500 p-2 rounded-md">
              <BuildingLibraryIcon className="text-white h-6 w-6" />
            </div>
            <span className="text-xl font-bold text-gray-800">ComunityHere</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-500 text-white'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  }`
                }
              >
                {link.icon}
                <span>{link.name}</span>
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center">
            <button className="p-2 rounded-full text-gray-500 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500">
                <UserCircleIcon />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
