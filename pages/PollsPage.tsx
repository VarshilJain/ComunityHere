
import React, { useState, useMemo } from 'react';
import { POLLS } from '../constants';
import type { Poll, PollOption } from '../types';
import { PlusCircleIcon, ChartBarIcon } from '../components/Icons';

const PollCard: React.FC<{ poll: Poll }> = ({ poll }) => {
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    return (
        <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start mb-2">
                <div>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${poll.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{poll.status}</span>
                    <span className="text-gray-600 text-sm ml-2">• {poll.event}</span>
                </div>
            </div>
            <h3 className="text-lg font-bold text-gray-800">{poll.title}</h3>
            <p className="text-sm text-gray-500 mb-4">By {poll.organizer} • {poll.totalVotes} votes</p>
            
            <div className="space-y-3">
                {poll.options.map(option => {
                    if (poll.status === 'Active') {
                        return (
                             <button 
                                key={option.id} 
                                onClick={() => setSelectedOption(option.id)}
                                className={`w-full text-left p-3 border rounded-lg transition-all ${selectedOption === option.id ? 'bg-brand-600 border-brand-600 text-white' : 'bg-white border-gray-200 hover:border-brand-400'}`}
                            >
                                {option.text}
                            </button>
                        )
                    } else {
                        const percentage = poll.totalVotes > 0 ? Math.round((option.votes / poll.totalVotes) * 100) : 0;
                        return (
                             <div key={option.id} className="relative border border-gray-200 rounded-lg p-3 overflow-hidden">
                                <div className="absolute top-0 left-0 h-full bg-brand-50" style={{width: `${percentage}%`}}></div>
                                <div className="relative flex justify-between items-center">
                                    <span className="font-medium text-gray-700">{option.text}</span>
                                    <span className="text-sm text-gray-600 font-semibold">{option.votes} votes ({percentage}%)</span>
                                </div>
                            </div>
                        )
                    }
                })}
            </div>
            {poll.status === 'Closed' && (
                <div className="mt-4 p-3 bg-gray-50 rounded-lg text-sm text-gray-600 text-center">
                    This poll has been closed. View results above.
                </div>
            )}
        </div>
    );
};

const CreatePollForm: React.FC<{ onCancel: () => void }> = ({ onCancel }) => (
    <div className="bg-white/80 border border-brand-100 rounded-xl shadow-sm p-6 mt-8 backdrop-blur-sm">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Create New Poll</h3>
        <form className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700">Select Event *</label>
                <select className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm rounded-md">
                    <option>Choose an event...</option>
                    <option>TechFest 2024 - Coding Competition</option>
                    <option>Digital Marketing Workshop</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Poll Question *</label>
                <input type="text" placeholder="What would you like to ask?" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"/>
            </div>
             <div>
                <label className="block text-sm font-medium text-gray-700">Options *</label>
                <input type="text" placeholder="Option 1" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"/>
                <input type="text" placeholder="Option 2" className="mt-2 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"/>
                <input type="text" placeholder="Option 3" className="mt-2 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"/>
                <input type="text" placeholder="Option 4" className="mt-2 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500"/>
            </div>
            <div className="flex justify-end space-x-3 pt-2">
                <button type="button" onClick={onCancel} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button>
                <button type="submit" className="bg-brand-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-brand-700">Create Poll</button>
            </div>
        </form>
    </div>
);


const PollsPage: React.FC = () => {
    const [filter, setFilter] = useState<'All' | 'Active' | 'Closed'>('All');
    const [showCreateForm, setShowCreateForm] = useState(false);
    
    const filteredPolls = useMemo(() => {
        if (filter === 'All') return POLLS;
        return POLLS.filter(p => p.status === filter);
    }, [filter]);

    const activeCount = POLLS.filter(p => p.status === 'Active').length;
    const totalVotes = POLLS.reduce((sum, p) => sum + p.totalVotes, 0);

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex justify-between items-start mb-8">
                <div className="flex items-center space-x-4">
                    <div className="bg-brand-600 text-white p-4 rounded-xl"><ChartBarIcon className="w-8 h-8"/></div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800">Event Polls</h1>
                        <p className="text-gray-500 mt-1">Vote on event preferences and share your feedback</p>
                    </div>
                </div>
                 <button onClick={() => setShowCreateForm(prev => !prev)} className="bg-brand-600 text-white font-semibold py-2 px-4 rounded-lg flex items-center space-x-2 hover:bg-brand-700">
                    <PlusCircleIcon />
                    <span>Create Poll</span>
                </button>
            </div>
            
            {showCreateForm && <CreatePollForm onCancel={() => setShowCreateForm(false)} />}
            
            <div className="grid md:grid-cols-3 gap-6 my-8">
                <div className="bg-white/70 backdrop-blur-sm border border-brand-100 p-6 rounded-xl shadow-sm"><p className="text-gray-500">Active Polls</p><p className="text-2xl font-bold">{activeCount}</p></div>
                <div className="bg-white/70 backdrop-blur-sm border border-brand-100 p-6 rounded-xl shadow-sm"><p className="text-gray-500">Total Votes</p><p className="text-2xl font-bold">{totalVotes}</p></div>
                <div className="bg-white/70 backdrop-blur-sm border border-brand-100 p-6 rounded-xl shadow-sm"><p className="text-gray-500">Participation</p><p className="text-2xl font-bold">87%</p></div>
            </div>

             <div className="flex items-center space-x-2 mb-8">
                <button onClick={() => setFilter('All')} className={`px-4 py-2 rounded-lg font-semibold ${filter === 'All' ? 'bg-brand-600 text-white' : 'bg-white text-gray-600'}`}>All</button>
                <button onClick={() => setFilter('Active')} className={`px-4 py-2 rounded-lg font-semibold ${filter === 'Active' ? 'bg-brand-600 text-white' : 'bg-white text-gray-600'}`}>Active</button>
                <button onClick={() => setFilter('Closed')} className={`px-4 py-2 rounded-lg font-semibold ${filter === 'Closed' ? 'bg-brand-600 text-white' : 'bg-white text-gray-600'}`}>Closed</button>
            </div>
            
            <div className="space-y-6">
                {filteredPolls.map(poll => <PollCard key={poll.id} poll={poll} />)}
            </div>

        </div>
    );
};

export default PollsPage;
