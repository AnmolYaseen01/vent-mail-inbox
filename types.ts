
export enum TargetType {
  BOSS = 'The Boss',
  EX = 'The Ex',
  MONDAY = 'Monday Mornings',
  TRAFFIC = 'Rush Hour Traffic',
  TECH = 'Slow Technology',
  OTHER = 'General Grievance'
}

export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface Letter {
  id: string;
  target: TargetType;
  subject: string;
  body: string;
  timestamp: number;
  isRead: boolean;
  messages: Message[]; // Full conversation history
  heatLevel: number;
}

export interface User {
  username: string;
  lastLogin: number;
}

export interface TargetMetadata {
  id: TargetType;
  label: string;
  icon: string;
  description: string;
}
