
import React from 'react';
import { NavLink } from 'react-router-dom';
import HomeIcon from './icons/HomeIcon';
import DeviceIcon from './icons/DeviceIcon';
import AutomationIcon from './icons/AutomationIcon';
import ReportIcon from './icons/ReportIcon';
import CommunityIcon from './icons/CommunityIcon';
import SettingsIcon from './icons/SettingsIcon';

const navItems = [
  { path: '/home', label: 'Home', icon: HomeIcon },
  { path: '/devices', label: 'Devices', icon: DeviceIcon },
  { path: '/automation', label: 'Automation', icon: AutomationIcon },
  { path: '/reports', label: 'Reports', icon: ReportIcon },
  { path: '/community', label: 'Community', icon: CommunityIcon },
  { path: '/settings', label: 'Settings', icon: SettingsIcon },
];

const BottomNav: React.FC = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200 shadow-lg">
      <div className="max-w-4xl mx-auto flex justify-around">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full pt-2 pb-1 text-xs transition-colors duration-200 ${
                isActive ? 'text-primary' : 'text-on-surface-secondary hover:text-primary'
              }`
            }
          >
            <Icon className="w-6 h-6 mb-1" />
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
