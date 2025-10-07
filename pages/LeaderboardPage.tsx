
import React from 'react';
import { LEADERBOARD_USERS } from '../constants';
import type { LeaderboardUser } from '../types';
import { TrophyIcon, UsersIcon } from '../components/Icons';


const colorClassMap: Record<string, { bg: string; text: string }> = {
    amber: { bg: 'bg-amber-100', text: 'text-amber-600' },
    slate: { bg: 'bg-slate-100', text: 'text-slate-600' },
    orange: { bg: 'bg-orange-100', text: 'text-orange-600' },
    emerald: { bg: 'bg-emerald-100', text: 'text-emerald-600' },
    rose: { bg: 'bg-rose-100', text: 'text-rose-600' },
    sky: { bg: 'bg-sky-100', text: 'text-sky-600' },
    indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600' },
    teal: { bg: 'bg-teal-100', text: 'text-teal-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
    cyan: { bg: 'bg-cyan-100', text: 'text-cyan-600' },
};

const PodiumCard: React.FC<{ user: LeaderboardUser, rank: number }> = ({ user, rank }) => {
    const rankStyles = {
        1: { border: 'border-amber-400', shadow: 'shadow-amber-200', text: 'text-amber-500', tag: 'bg-amber-400 text-white', yTranslate: 'transform -translate-y-4' },
        2: { border: 'border-slate-400', shadow: 'shadow-slate-200', text: 'text-slate-600', tag: 'bg-slate-400 text-white', yTranslate: '' },
        3: { border: 'border-orange-400', shadow: 'shadow-orange-200', text: 'text-orange-600', tag: 'bg-orange-400 text-white', yTranslate: '' },
    };
    const style = rankStyles[rank as keyof typeof rankStyles];
    
    const colorClasses = colorClassMap[user.color] ?? colorClassMap.amber;
    return (
        <div className={`relative bg-white rounded-2xl p-6 text-center border-2 ${style.border} shadow-lg ${style.shadow} ${style.yTranslate} transition-transform hover:scale-105`}>
            <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${style.tag}`}>{rank}</div>
            <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center text-3xl font-bold mb-4 ${colorClasses.bg} ${colorClasses.text}`}>
                {user.initials}
            </div>
            <h3 className="font-bold text-gray-800 text-lg">{user.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{user.department}</p>
            <p className={`text-3xl font-extrabold ${style.text}`}>{user.score}</p>
            <p className="text-xs text-gray-400 mt-1">{user.events} events</p>
            {user.isChampion && <span className="mt-3 inline-block bg-amber-400 text-white text-xs font-bold px-3 py-1 rounded-full">Champion</span>}
        </div>
    )
};

const LeaderboardRow: React.FC<{ user: LeaderboardUser }> = ({ user }) => {
    const colorClasses = colorClassMap[user.color] ?? colorClassMap.amber;
    return (
        <div className={`flex items-center p-4 rounded-lg ${user.rank === 1 ? 'bg-gradient-to-r from-amber-300 to-yellow-400 text-white' : 'bg-white'}`}>
            <div className={`w-10 text-center font-bold ${user.rank === 1 ? 'text-white' : 'text-gray-600'}`}>{user.rank}</div>
            <div className="flex items-center flex-1 ml-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${colorClasses.bg} ${colorClasses.text}`}>{user.initials}</div>
                <div className="ml-4">
                    <p className={`font-semibold ${user.rank === 1 ? 'text-white' : 'text-gray-800'}`}>{user.name}</p>
                    <p className={`text-sm ${user.rank === 1 ? 'text-yellow-100' : 'text-gray-500'}`}>{user.department}</p>
                </div>
            </div>
            <div className={`w-24 text-right font-bold text-lg ${user.rank === 1 ? 'text-white' : 'text-cyan-600'}`}>{user.score}</div>
            {user.rank === 1 && <span className="ml-4 bg-white text-amber-500 font-bold px-3 py-1 rounded-full text-xs">Top 1</span>}
        </div>
    );
};


const LeaderboardPage: React.FC = () => {
    const top3 = LEADERBOARD_USERS.slice(0, 3);
    const rest = LEADERBOARD_USERS.slice(3);

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="text-center mb-12">
                <div className="inline-block bg-blue-100 text-blue-600 p-4 rounded-full mb-4">
                    <TrophyIcon className="w-8 h-8" />
                </div>
                <h1 className="text-4xl font-bold text-gray-800">Leaderboard</h1>
                <p className="text-gray-500 mt-2">Top performers in campus events</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end mb-16">
                <PodiumCard user={top3.find(u => u.rank === 2)!} rank={2} />
                <PodiumCard user={top3.find(u => u.rank === 1)!} rank={1} />
                <PodiumCard user={top3.find(u => u.rank === 3)!} rank={3} />
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white p-6 rounded-xl shadow-sm"><p className="text-gray-500">Total Participants</p><p className="text-2xl font-bold">{LEADERBOARD_USERS.length}</p></div>
                <div className="bg-white p-6 rounded-xl shadow-sm"><p className="text-gray-500">Avg. Score</p><p className="text-2xl font-bold">{Math.round(LEADERBOARD_USERS.reduce((s, u) => s + u.score, 0) / LEADERBOARD_USERS.length)}</p></div>
                <div className="bg-white p-6 rounded-xl shadow-sm"><p className="text-gray-500">Total Events</p><p className="text-2xl font-bold">{LEADERBOARD_USERS.reduce((s, u) => s + u.events, 0)}</p></div>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center"><UsersIcon className="w-6 h-6 mr-2 text-cyan-600"/> Complete Rankings</h3>
                <div className="space-y-2">
                    {LEADERBOARD_USERS.map(user => <LeaderboardRow key={user.id} user={user} />)}
                </div>
            </div>
        </div>
    );
};

export default LeaderboardPage;
