
import React from 'react';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';
import { ChevronRight, User, Bell, Lock, HelpCircle, LogOut } from 'lucide-react';

const SettingsItem: React.FC<{ icon: React.ElementType; label: string }> = ({ icon: Icon, label }) => (
    <li className="flex justify-between items-center py-4 border-b border-gray-200 last:border-b-0">
      <div className="flex items-center">
        <Icon className="w-5 h-5 mr-4 text-on-surface-secondary" />
        <span className="text-on-surface">{label}</span>
      </div>
      <ChevronRight className="w-5 h-5 text-gray-400" />
    </li>
  );


const Settings: React.FC = () => {
  const { user, logout } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-on-surface">Settings</h1>
        {user && <p className="text-on-surface-secondary">Logged in as {user.email}</p>}
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-2">Account</h2>
        <ul>
            <SettingsItem icon={User} label="Profile" />
            <SettingsItem icon={Lock} label="Password" />
        </ul>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-2">App Preferences</h2>
        <ul>
            <SettingsItem icon={Bell} label="Notifications" />
            <SettingsItem icon={User} label="Data Privacy" />
        </ul>
      </Card>
      
      <Card>
        <h2 className="text-xl font-semibold mb-2">Support</h2>
        <ul>
            <SettingsItem icon={HelpCircle} label="FAQ" />
            <SettingsItem icon={User} label="Contact Support" />
        </ul>
      </Card>

      <div className="pt-4">
        <button 
            onClick={logout}
            className="w-full flex items-center justify-center space-x-2 bg-red-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-600 transition-colors"
        >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Settings;
