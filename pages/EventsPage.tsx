
import React, { useState, useMemo } from 'react';
import { EVENTS } from '../constants';
import { MapPinIcon, UsersIcon, BuildingOfficeIcon, MagnifyingGlassIcon } from '../components/Icons';
import type { Event } from '../types';

const EventListItem: React.FC<{ event: Event }> = ({ event }) => {
    const typeColors = {
        Competition: 'border-red-500 text-red-600 bg-red-50',
        Workshop: 'border-blue-500 text-blue-600 bg-blue-50',
        Seminar: 'border-green-500 text-green-600 bg-green-50',
    };
    const progress = Math.round((event.registered / event.capacity) * 100);

    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 p-6 flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-start mb-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${typeColors[event.type]}`}>{event.type}</span>
                    <div className="text-right text-sm text-gray-500">
                        <p>Wed, {event.date}, 2024</p>
                        <p>@ {event.time}</p>
                    </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center"><MapPinIcon /><span className="ml-2">{event.location}</span></div>
                <div className="flex items-center"><UsersIcon /><span className="ml-2">{event.registered}/{event.capacity}</span></div>
                <div className="flex items-center"><BuildingOfficeIcon /><span className="ml-2">Organized by {event.organizer}</span></div>
                </div>
                <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Registration Progress</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-brand-600 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                    {event.tags.map(tag => (
                        <span key={tag} className="bg-gray-100 text-gray-600 text-xs font-medium px-2.5 py-1 rounded-full">{tag}</span>
                    ))}
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="w-full bg-white border border-gray-300 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">View Details</button>
                <button className="w-full bg-brand-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-brand-700 transition-colors">Register</button>
            </div>
        </div>
    );
};


const EventsPage: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [typeFilter, setTypeFilter] = useState('All Types');
    const [dateFilter, setDateFilter] = useState('');

    const filteredEvents = useMemo(() => {
        return EVENTS.filter(event => {
            const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                event.organizer.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesType = typeFilter === 'All Types' || event.type === typeFilter;
            // Date filter logic would be more complex with actual dates
            return matchesSearch && matchesType;
        });
    }, [searchTerm, typeFilter, dateFilter]);

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="text-center mb-12">
                <div className="inline-block bg-brand-100 text-brand-700 p-4 rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd"></path></svg>
                </div>
                <h1 className="text-4xl font-bold text-gray-800">All Events</h1>
                <p className="text-gray-500 mt-2">Discover and register for campus events</p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm border border-brand-100 rounded-xl p-4 mb-8 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative w-full md:flex-1">
                    <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search events, organizers..."
                        className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-brand-500 focus:border-brand-500"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <select 
                    className="w-full md:w-auto px-4 py-2 border border-gray-200 rounded-lg focus:ring-brand-500 focus:border-brand-500 bg-white"
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                >
                    <option>All Types</option>
                    <option>Competition</option>
                    <option>Workshop</option>
                    <option>Seminar</option>
                </select>
                <input 
                    type="date"
                    className="w-full md:w-auto px-4 py-2 border border-gray-200 rounded-lg focus:ring-brand-500 focus:border-brand-500"
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                />
            </div>
            
            <p className="text-gray-600 mb-6">{filteredEvents.length} events found</p>

            <div className="grid md:grid-cols-2 gap-8">
                {filteredEvents.map(event => (
                    <EventListItem key={event.id} event={event} />
                ))}
            </div>
        </div>
    );
};

export default EventsPage;
