
import React from 'react';
import { useApp } from '../context/AppContext';
import Card from '../components/Card';
import type { Device } from '../types';
import { Zap, Power, Cpu } from 'lucide-react';

const DeviceItem: React.FC<{ device: Device }> = ({ device }) => {
    const { toggleDeviceStatus, toggleAiControl } = useApp();
    const isOn = device.status === 'On';
  
    return (
      <li className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center">
          <div className={`w-3 h-3 rounded-full mr-4 ${isOn ? 'bg-green-500' : 'bg-gray-400'}`}></div>
          <div>
            <p className="font-semibold text-on-surface">{device.name}</p>
            <p className="text-sm text-on-surface-secondary">
              {isOn ? `${device.consumption} kW` : 'Off'}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
            <button
                onClick={() => toggleAiControl(device.id)}
                className={`p-2 rounded-full transition-colors ${device.isAiControlled ? 'bg-blue-100 text-secondary' : 'bg-gray-200 text-gray-500'}`}
                title={device.isAiControlled ? "AI Control On" : "AI Control Off"}
            >
                <Cpu className="w-5 h-5" />
            </button>
            <button 
                onClick={() => toggleDeviceStatus(device.id)}
                className={`p-2 rounded-full transition-colors ${isOn ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}
                title={isOn ? "Turn Off" : "Turn On"}
            >
                <Power className="w-5 h-5" />
            </button>
        </div>
      </li>
    );
  };
  

const Devices: React.FC = () => {
  const { devices } = useApp();

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-on-surface">Your Devices</h1>
      
      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">All Connected Devices</h2>
          <button className="bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-focus transition-colors">
            + Add Device
          </button>
        </div>
        <ul className="space-y-3">
          {devices.map(device => (
            <DeviceItem key={device.id} device={device} />
          ))}
        </ul>
      </Card>
    </div>
  );
};

export default Devices;
