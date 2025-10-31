
import { useState } from 'react';
import type { Device, AutomationRule, CommunityChallenge, LeaderboardUser, Badge } from '../types';
import { Leaf, Bolt, Lightbulb } from 'lucide-react';

// Using a placeholder for icons that would be more specific
// Fix: Directly assign lucide-react components to satisfy the type and avoid JSX parsing issues in a .ts file.
const GreenGuruIcon = Leaf;
const PowerSaverIcon = Bolt;
const LightWatcherIcon = Lightbulb;


export const useMockData = () => {
    const [devices] = useState<Device[]>([
        { id: '1', name: 'Living Room Lights', category: 'Lighting', status: 'On', consumption: 0.12, isAiControlled: true },
        { id: '2', name: 'Main HVAC', category: 'HVAC', status: 'On', consumption: 1.5, isAiControlled: true },
        { id: '3', name: 'Kitchen Refrigerator', category: 'Appliances', status: 'On', consumption: 0.2, isAiControlled: false },
        { id: '4', name: 'Bedroom Lamp', category: 'Lighting', status: 'Off', consumption: 0, isAiControlled: true },
        { id: '5', name: 'Smart TV', category: 'Other', status: 'Off', consumption: 0.01, isAiControlled: false },
    ]);
    
    const [automationRules] = useState<AutomationRule[]>([
        { id: 'a1', name: 'HVAC Schedule', description: 'AI optimized heating and cooling', type: 'AI Schedule' },
        { id: 'a2', name: 'Lighting Schedule', description: 'AI learns your lighting habits', type: 'AI Schedule' },
        { id: 'a3', name: 'Nobody Home', description: 'Turn off all non-essential devices', type: 'Custom Rule' }
    ]);

    const [challenge] = useState<CommunityChallenge>({
        id: 'c1',
        title: 'Reduce standby power by 10% this week!',
        description: 'Unplug unused chargers and turn off devices at the wall to minimize "vampire" power drain.'
    });

    const [leaderboard] = useState<LeaderboardUser[]>([
        { rank: 1, name: 'EcoWarrior Jane', savings: 15.2, avatarUrl: 'https://picsum.photos/seed/user-jane/100/100' },
        { rank: 2, name: 'You', savings: 12.5, avatarUrl: 'https://picsum.photos/seed/user-alex/100/100' }, // This will be dynamic in a real app
        { rank: 3, name: 'PowerSaver Pat', savings: 11.8, avatarUrl: 'https://picsum.photos/seed/user-pat/100/100' },
    ]);

    const [badges] = useState<Badge[]>([
        { id: 'b1', name: 'Green Guru', icon: GreenGuruIcon },
        { id: 'b2', name: 'Power Saver', icon: PowerSaverIcon },
        { id: 'b3', name: 'Light Watcher', icon: LightWatcherIcon },
    ]);

    return { devices, automationRules, challenge, leaderboard, badges };
};
