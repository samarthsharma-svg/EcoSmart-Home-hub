
export interface User {
  name: string;
  email: string;
  avatarUrl: string;
}

export interface Device {
  id: string;
  name: string;
  category: 'HVAC' | 'Lighting' | 'Appliances' | 'Other';
  status: 'On' | 'Off';
  consumption: number; // in kW
  isAiControlled: boolean;
}

export interface AutomationRule {
    id: string;
    name: string;
    description: string;
    type: 'AI Schedule' | 'Custom Rule';
}

export interface CommunityChallenge {
    id: string;
    title: string;
    description: string;
}

export interface LeaderboardUser {
    rank: number;
    name: string;
    savings: number; // percentage
    avatarUrl: string;
}

export interface Badge {
    id: string;
    name: string;
    icon: React.ComponentType<{ className?: string }>;
}
