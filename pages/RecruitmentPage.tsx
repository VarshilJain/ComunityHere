import React, { useState, useMemo } from 'react';
import { COMMITTEES } from '../constants';
import type { Committee } from '../types';
import { ClipboardDocumentListIcon, CheckCircleIcon, UsersIcon, TrophyIcon } from '../components/Icons';

const CommitteeCard: React.FC<{ committee: Committee }> = ({ committee }) => {
    const progress = Math.min(Math.round((committee.applications / 150) * 100), 100); // Assume max applications for progress bar is 150
    const statusColor = committee.status === 'Active' ? 'text-green-500 bg-green-100' : 'text-gray-500 bg-gray-100';
    
    return (
        <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col">
            <div className={`bg-gradient-to-br ${committee.color} p-6 rounded-t-xl text-white`}>
                <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                        <div className="bg-white/30 p-2 rounded-lg text-2xl">{committee.logo}</div>
                        <div>
                            <h3 className="text-xl font-bold">{committee.name}</h3>
                            <p className="text-sm opacity-90">{committee.fullName}</p>
                        </div>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1 rounded-full ${statusColor}`}>{committee.status}</span>
                </div>
            </div>
            <div className="p-6 flex-grow flex flex-col">
                <p className="text-gray-600 text-sm mb-4 flex-grow">{committee.description}</p>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <p><strong>Closes:</strong> {committee.closes}</p>
                    <p><strong>Positions:</strong> {committee.positions} positions • {committee.applied} applied</p>
                    <p><strong>Location:</strong> {committee.location}</p>
                </div>
                <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Applications</span>
                        <span>{committee.applications}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-gradient-to-r from-cyan-400 to-blue-500 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
                <button className={`w-full font-semibold py-2 px-4 rounded-lg transition-colors text-white ${committee.status === 'Active' ? 'bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700' : 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600'}`}>
                    {committee.status === 'Active' ? 'View Details' : 'View Results'}
                </button>
            </div>
        </div>
    );
};

const StatCard: React.FC<{ title: string; value: number | string; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm flex items-center space-x-4">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">{icon}</div>
        <div>
            <p className="text-gray-500 text-sm">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);


const RecruitmentPage: React.FC = () => {
    const [filter, setFilter] = useState<'All' | 'Active' | 'Closed'>('All');
    
    const filteredCommittees = useMemo(() => {
        if (filter === 'All') return COMMITTEES;
        return COMMITTEES.filter(c => c.status === filter);
    }, [filter]);

    const activeCount = COMMITTEES.filter(c => c.status === 'Active').length;
    const closedCount = COMMITTEES.filter(c => c.status === 'Closed').length;

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="mb-12">
                <div className="flex items-center space-x-4">
                    <div className="bg-brand-600 text-white p-4 rounded-xl"><ClipboardDocumentListIcon className="w-8 h-8"/></div>
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800">Committee Recruitment</h1>
                        <p className="text-gray-500 mt-1">Join student committees and make an impact</p>
                    </div>
                </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Drives" value={COMMITTEES.length} icon={<ClipboardDocumentListIcon className="w-6 h-6"/>} />
                <StatCard title="Active" value={activeCount} icon={<CheckCircleIcon className="w-6 h-6"/>} />
                <StatCard title="Closed" value={closedCount} icon={<UsersIcon className="w-6 h-6"/>} />
                <StatCard title="Positions" value={COMMITTEES.reduce((sum, c) => sum + c.positions, 0)} icon={<TrophyIcon className="w-6 h-6"/>} />
            </div>

            <div className="flex items-center space-x-2 mb-8">
                <button onClick={() => setFilter('All')} className={`px-4 py-2 rounded-lg font-semibold ${filter === 'All' ? 'bg-brand-600 text-white' : 'bg-white text-gray-600'}`}>All</button>
                <button onClick={() => setFilter('Active')} className={`px-4 py-2 rounded-lg font-semibold ${filter === 'Active' ? 'bg-brand-600 text-white' : 'bg-white text-gray-600'}`}>Active ({activeCount})</button>
                <button onClick={() => setFilter('Closed')} className={`px-4 py-2 rounded-lg font-semibold ${filter === 'Closed' ? 'bg-brand-600 text-white' : 'bg-white text-gray-600'}`}>Closed ({closedCount})</button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCommittees.map(committee => (
                    <CommitteeCard key={committee.id} committee={committee} />
                ))}
            </div>
        </div>
    );
};

export default RecruitmentPage;