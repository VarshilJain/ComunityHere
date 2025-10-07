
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
      <section className="bg-gradient-to-r from-cyan-400 to-blue-600 text-white py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">Discover Amazing Campus Events</h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Join competitions, workshops, and seminars that will shape your future. Connect, learn, and grow with your peers.
          </p>
          <Link to="/events" className="bg-white text-cyan-600 font-bold py-3 px-8 rounded-full inline-flex items-center hover:bg-gray-100 transition-transform transform hover:scale-105 duration-300">
            Explore All Events <ArrowRightIcon />
          </Link>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <div>
                <h2 className="text-3xl font-bold text-gray-800">Upcoming Events</h2>
                <p className="text-gray-500 mt-1">Don't miss out on these exciting opportunities</p>
            </div>
            <Link to="/events" className="text-cyan-600 font-semibold flex items-center hover:text-cyan-700">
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
              <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 flex flex-col md:flex-row justify-between items-center">
                  <div className="text-center md:text-left mb-6 md:mb-0">
                      <h3 className="text-2xl font-bold text-gray-800">Are you a student committee?</h3>
                      <p className="text-gray-600 mt-2">Register your committee to organize events, create polls, and connect with thousands of students on ComunityHere.</p>
                  </div>
                  <Link to="/registration" className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg inline-flex items-center hover:bg-blue-700 transition-colors duration-300 whitespace-nowrap">
                    Register Your Committee <ChevronRightIcon />
                  </Link>
              </div>
          </div>
      </section>

      {/* Stats Section */}
      <div className="bg-gradient-to-r from-cyan-400 to-blue-600">
        <section className="container mx-auto px-6 py-16">
            <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-8">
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
