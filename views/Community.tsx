
import React from 'react';
import Card from '../components/Card';
import { useMockData } from '../hooks/useMockData';
import { Award, Trophy } from 'lucide-react';

const Community: React.FC = () => {
    const { challenge, leaderboard, badges } = useMockData();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-on-surface">Community</h1>
      
      <Card className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
        <h2 className="text-2xl font-bold mb-2">{challenge.title}</h2>
        <p className="mb-4">{challenge.description}</p>
        <button className="w-full bg-white text-indigo-600 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-colors">
            Join Challenge
        </button>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Weekly Leaderboard</h2>
        <ul className="space-y-3">
          {leaderboard.map(user => (
            <li key={user.rank} className={`flex items-center justify-between p-3 rounded-lg ${user.name === 'You' ? 'bg-primary/10 border border-primary' : 'bg-gray-50'}`}>
              <div className="flex items-center space-x-3">
                <span className="font-bold text-lg w-6 text-center">{user.rank}</span>
                <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
                <span className="font-semibold">{user.name}</span>
              </div>
              <div className="text-right">
                <p className="font-bold text-primary">{user.savings}%</p>
                <p className="text-xs text-on-surface-secondary">Saved</p>
              </div>
            </li>
          ))}
        </ul>
        <button className="mt-4 w-full text-primary font-semibold">View Full Leaderboard</button>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Your Achievements</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
            {badges.map(badge => (
                <div key={badge.id} className="flex flex-col items-center p-2 rounded-lg bg-gray-50">
                    <div className="p-3 bg-yellow-100 rounded-full mb-2">
                        <badge.icon className="w-8 h-8 text-yellow-500" />
                    </div>
                    <p className="text-sm font-semibold">{badge.name}</p>
                </div>
            ))}
        </div>
      </Card>
    </div>
  );
};

export default Community;
