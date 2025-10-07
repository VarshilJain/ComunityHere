
import React from 'react';
import { Link } from 'react-router-dom';
import { EVENTS } from '../constants';
import { MapPinIcon, UsersIcon, BuildingOfficeIcon, ArrowRightIcon, ChevronRightIcon } from '../components/Icons';
import type { Event } from '../types';

const EventCard: React.FC<{ event: Event }> = ({ event }) => {
  const typeColors = {
    Competition: 'bg-red-100 text-red-800',
    Workshop: 'bg-blue-100 text-blue-800',
    Seminar: 'bg-green-100 text-green-800',
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      <div className="p-6 flex-grow">
        <div className="flex justify-between items-start mb-4">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${typeColors[event.type]}`}>{event.type}</span>
          <div className="text-right">
            <p className="font-bold text-gray-800 text-lg">{event.date}</p>
            <p className="text-sm text-gray-500">{event.time}</p>
          </div>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
        <p className="text-gray-600 text-sm mb-6 flex-grow">{event.description}</p>
        <div className="space-y-3 text-sm text-gray-500">
          <div className="flex items-center">
            <MapPinIcon />
            <span className="ml-2">{event.location}</span>
          </div>
          <div className="flex items-center">
            <UsersIcon />
            <span className="ml-2">{event.registered}/{event.capacity} registered</span>
          </div>
          <div className="flex items-center">
            <BuildingOfficeIcon />
            <span className="ml-2">{event.organizer}</span>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 p-4">
        <button className="w-full bg-cyan-500 text-white font-bold py-2 px-4 rounded-md hover:bg-cyan-600 transition-colors duration-300">
          Register Now
        </button>
      </div>
    </div>
  );
};

const StatCard: React.FC<{ value: string; label: string }> = ({ value, label }) => (
    <div className="text-center">
        <p className="text-4xl font-bold text-cyan-500">{value}</p>
        <p className="text-gray-600 mt-1">{label}</p>
    </div>
);

const HomePage: React.FC = () => {
  const upcomingEvents = EVENTS.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800"></div>
        <div className="relative">
          <div className="container mx-auto px-6 py-20 md:py-28">
            <div className="max-w-3xl">
              <span className="inline-block text-brand-200 font-semibold tracking-wide uppercase text-xs mb-4">Campus Hub</span>
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white">Discover Amazing Campus Events</h1>
              <p className="text-brand-100 text-lg md:text-xl mt-4">
                Join competitions, workshops, and seminars. Connect, learn, and grow with your peers.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <Link to="/events" className="bg-white text-brand-700 font-bold py-3 px-6 rounded-xl inline-flex items-center shadow-sm hover:shadow-md transition">
                  Explore All Events <ArrowRightIcon />
                </Link>
                <Link to="/registration" className="bg-brand-500/20 text-white font-semibold py-3 px-6 rounded-xl hover:bg-brand-500/30 transition">
                  Join a Committee
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 bottom-0 hidden md:block opacity-20">
          <svg width="480" height="480" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#fff" d="M41.7,-59.1C53.6,-50.9,62.2,-38.5,68.5,-24.8C74.8,-11.2,78.8,4,76.3,18.8C73.7,33.5,64.6,47.8,51.8,58.4C39.1,69,22.7,75.9,6.5,68.8C-9.7,61.6,-19.4,40.3,-30.8,26.6C-42.2,12.8,-55.3,6.6,-61.4,-4.3C-67.5,-15.2,-66.7,-30.9,-58.6,-41.7C-50.5,-52.5,-35.2,-58.4,-20.3,-63.3C-5.4,-68.1,9.1,-71.9,21.7,-68.5C34.3,-65.1,45,-54.5,41.7,-59.1Z" transform="translate(100 100)" />
          </svg>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <div>
                <h2 className="text-3xl font-bold text-gray-800">Upcoming Events</h2>
                <p className="text-gray-500 mt-1">Don't miss out on these exciting opportunities</p>
            </div>
            <Link to="/events" className="text-brand-700 font-semibold flex items-center hover:text-brand-800">
              View All <ChevronRightIcon />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16">
          <div className="container mx-auto px-6">
              <div className="bg-white/70 backdrop-blur-sm border border-brand-100 rounded-2xl shadow-sm p-8 md:p-12 flex flex-col md:flex-row justify-between items-center">
                  <div className="text-center md:text-left mb-6 md:mb-0">
                      <h3 className="text-2xl font-bold text-gray-800">Are you a student committee?</h3>
                      <p className="text-gray-600 mt-2">Register your committee to organize events, create polls, and connect with thousands of students on ComunityHere.</p>
                  </div>
                  <Link to="/registration" className="bg-brand-600 text-white font-bold py-3 px-6 rounded-lg inline-flex items-center hover:bg-brand-700 transition-colors duration-300 whitespace-nowrap">
                    Register Your Committee <ChevronRightIcon />
                  </Link>
              </div>
          </div>
      </section>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-700">
        <section className="container mx-auto px-6 py-16">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
                     <div className="text-center">
                        <p className="text-4xl font-bold">50+</p>
                        <p className="opacity-90 mt-1">Events This Month</p>
                    </div>
                     <div className="text-center">
                        <p className="text-4xl font-bold">1,200+</p>
                        <p className="opacity-90 mt-1">Active Participants</p>
                    </div>
                     <div className="text-center">
                        <p className="text-4xl font-bold">25</p>
                        <p className="opacity-90 mt-1">Student Committees</p>
                    </div>
                     <div className="text-center">
                        <p className="text-4xl font-bold">$15K</p>
                        <p className="opacity-90 mt-1">Prizes This Year</p>
                    </div>
                </div>
            </div>
        </section>
      </div>

    </div>
  );
};

export default HomePage;
