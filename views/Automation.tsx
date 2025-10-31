
import React from 'react';
import Card from '../components/Card';
import { useMockData } from '../hooks/useMockData';
import { Cpu, Zap, PlusCircle } from 'lucide-react';

const Automation: React.FC = () => {
    const { automationRules } = useMockData();
    const aiSchedules = automationRules.filter(r => r.type === 'AI Schedule');
    const customRules = automationRules.filter(r => r.type === 'Custom Rule');

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-on-surface">Automation</h1>
      
      <Card className="bg-blue-50 border border-blue-200">
        <div className="flex items-center space-x-4">
            <Cpu className="w-8 h-8 text-secondary" />
            <div>
                <h2 className="text-xl font-semibold text-secondary">AI Learning</h2>
                <p className="text-on-surface-secondary">Optimizing your heating schedule for maximum efficiency.</p>
            </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Smart Schedules</h2>
        <ul className="space-y-3">
            {aiSchedules.map(rule => (
                <li key={rule.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                        <p className="font-semibold">{rule.name}</p>
                        <p className="text-sm text-on-surface-secondary">{rule.description}</p>
                    </div>
                    <button className="text-on-surface-secondary hover:text-primary">Edit</button>
                </li>
            ))}
        </ul>
      </Card>

      <Card>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Custom Rules</h2>
            <button className="flex items-center space-x-2 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-focus transition-colors">
                <PlusCircle className="w-5 h-5" />
                <span>Create Rule</span>
            </button>
        </div>
        <ul className="space-y-3">
        {customRules.map(rule => (
                <li key={rule.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                        <p className="font-semibold">{rule.name}</p>
                        <p className="text-sm text-on-surface-secondary">{rule.description}</p>
                    </div>
                    <button className="text-on-surface-secondary hover:text-primary">Edit</button>
                </li>
            ))}
        </ul>
      </Card>
    </div>
  );
};

export default Automation;
