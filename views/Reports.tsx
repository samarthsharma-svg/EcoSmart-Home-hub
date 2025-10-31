
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import Card from '../components/Card';
import { getTailoredTips } from '../services/geminiService';
import { List } from 'lucide-react';

const consumptionData = [
  { name: 'HVAC', usage: 192.5 },
  { name: 'Lighting', usage: 70 },
  { name: 'Appliances', usage: 52.5 },
  { name: 'Other', usage: 35 },
];

const historyData = [
    { name: 'Mon', usage: 12 }, { name: 'Tue', usage: 15 }, { name: 'Wed', usage: 11 },
    { name: 'Thu', usage: 14 }, { name: 'Fri', usage: 16 }, { name: 'Sat', usage: 18 },
    { name: 'Sun', usage: 17 },
];

const Reports: React.FC = () => {
  const [tips, setTips] = useState<string[]>([]);
  const [isLoadingTips, setIsLoadingTips] = useState(true);

  useEffect(() => {
    const fetchTips = async () => {
      setIsLoadingTips(true);
      const reportSummary = `HVAC: 55%, Lighting: 20%, Appliances: 15%, Other: 10%. Total Consumption: 350 kWh.`;
      const generatedTips = await getTailoredTips(reportSummary);
      setTips(generatedTips);
      setIsLoadingTips(false);
    };
    fetchTips();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-on-surface">Reports</h1>
      
      <Card className="bg-primary text-white text-center">
        <p className="font-semibold">Monthly Savings Report - June 2024</p>
        <p className="text-5xl font-bold my-2">$45 SAVED</p>
        <p className="opacity-80">12.5% less energy than last month!</p>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Consumption Breakdown</h2>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={consumptionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis label={{ value: 'kWh', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="usage" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      
      <Card>
        <h2 className="text-xl font-semibold mb-4">Usage History (This Week)</h2>
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <LineChart data={historyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="usage" stroke="#3B82F6" strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4 flex items-center">
            <List className="w-5 h-5 mr-2 text-primary" />
            AI Tailored Tips
        </h2>
        {isLoadingTips ? (
            <div className="space-y-3 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-full"></div>
                <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
        ) : (
            <ul className="space-y-2 list-disc list-inside text-on-surface-secondary">
                {tips.map((tip, index) => <li key={index}>{tip}</li>)}
            </ul>
        )}
      </Card>

      <Card className="bg-gray-800 text-white text-center">
        <p className="text-lg">How your home compares to others:</p>
        <p className="text-4xl font-bold my-2 text-green-400">BETTER THAN 75%</p>
        <p className="text-gray-400">You're in the top quartile for energy efficiency!</p>
      </Card>
    </div>
  );
};

export default Reports;
