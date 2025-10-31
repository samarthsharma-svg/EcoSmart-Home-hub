
import React, { useEffect, useState, useMemo } from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useApp } from '../context/AppContext';
import Card from '../components/Card';
import { getAiInsight, getWellnessTip } from '../services/geminiService';
import { Leaf, Zap, Lightbulb } from 'lucide-react';

const Home: React.FC = () => {
  const { user, devices } = useApp();
  const [aiInsight, setAiInsight] = useState('Generating AI insight...');
  const [wellnessTip, setWellnessTip] = useState('Fetching wellness tip...');
  const [isLoadingInsight, setIsLoadingInsight] = useState(true);
  const [isLoadingTip, setIsLoadingTip] = useState(true);

  useEffect(() => {
    const fetchAiData = async () => {
      setIsLoadingInsight(true);
      const activeDevices = devices.filter(d => d.status === 'On').map(d => `${d.name} (${d.consumption} kW)`).join(', ');
      const usageData = `Current active devices: ${activeDevices || 'None'}. It's currently 8 PM.`;
      const insight = await getAiInsight(usageData);
      setAiInsight(insight);
      setIsLoadingInsight(false);
    };

    const fetchWellnessTip = async () => {
        setIsLoadingTip(true);
        const tip = await getWellnessTip();
        setWellnessTip(tip);
        setIsLoadingTip(false);
    };

    fetchAiData();
    fetchWellnessTip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const energyData = useMemo(() => {
    const categories = { HVAC: 0, Lighting: 0, Appliances: 0, Other: 0 };
    devices.forEach(device => {
        if (device.status === 'On') {
            categories[device.category] += device.consumption;
        }
    });
    return Object.entries(categories).map(([name, value]) => ({ name, value: parseFloat(value.toFixed(2)) })).filter(item => item.value > 0);
  }, [devices]);

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#6366F1'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-on-surface">Welcome, {user?.name}</h1>
          <p className="text-on-surface-secondary">Here's your home's overview.</p>
        </div>
        <img src={user?.avatarUrl} alt="User Avatar" className="w-14 h-14 rounded-full" />
      </div>

      <Card className="bg-gradient-to-br from-primary to-green-600 text-white">
        <div className="flex items-center space-x-4">
          <Leaf className="w-10 h-10" />
          <div>
            <p className="text-lg">On track to save</p>
            <p className="text-4xl font-bold">$45 this month!</p>
            <p className="text-sm opacity-80 mt-1">Total saved: $287</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Real-time Energy Use</h2>
          {energyData.length > 0 ? (
            <div style={{ width: '100%', height: 250 }}>
                <ResponsiveContainer>
                    <PieChart>
                    <Pie data={energyData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
                        {energyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
            </div>
           ) : (
            <div className="flex items-center justify-center h-[250px] text-on-surface-secondary">
                <p>No devices are currently active.</p>
            </div>
           )}
        </Card>

        <Card className="flex flex-col justify-between bg-secondary/10">
          <div>
            <h2 className="text-xl font-semibold mb-2 flex items-center">
              <Zap className="w-5 h-5 mr-2 text-secondary" />
              AI Insight
            </h2>
            {isLoadingInsight ? (
                 <div className="animate-pulse flex space-x-4">
                    <div className="flex-1 space-y-3 py-1">
                        <div className="h-2 bg-slate-300 rounded"></div>
                        <div className="h-2 bg-slate-300 rounded"></div>
                    </div>
                </div>
            ) : (
                <p className="text-on-surface-secondary">{aiInsight}</p>
            )}
          </div>
          <button className="mt-4 w-full bg-secondary text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
            Apply Suggestion
          </button>
        </Card>
      </div>

      <Card>
        <div className="flex items-start space-x-4">
          <Lightbulb className="w-6 h-6 text-yellow-500 mt-1" />
          <div>
            <h2 className="text-xl font-semibold mb-1">Daily Wellness Tip</h2>
            {isLoadingTip ? (
                <div className="animate-pulse h-4 bg-slate-300 rounded w-3/4"></div>
            ) : (
                <p className="text-on-surface-secondary">{wellnessTip}</p>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Home;
