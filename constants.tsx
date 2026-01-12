
import { TargetType, TargetMetadata } from './types';

export const TARGETS: TargetMetadata[] = [
  { id: TargetType.BOSS, label: 'The Boss', icon: '👔', description: 'Unreasonable deadlines and micromanagement.' },
  { id: TargetType.EX, label: 'The Ex', icon: '💔', description: 'Old wounds and "we need to talk" texts.' },
  { id: TargetType.MONDAY, label: 'Monday', icon: '☕', description: 'The audacity of a new work week.' },
  { id: TargetType.TRAFFIC, label: 'Traffic', icon: '🚗', description: 'Gridlock and blinker-less lane changes.' },
  { id: TargetType.TECH, label: 'Tech Lag', icon: '📶', description: 'Spinning wheels and 1% battery.' },
  { id: TargetType.OTHER, label: 'General', icon: '🌑', description: 'Everything else that grinds your gears.' },
];

export const APP_NAME = "Vent Mail Inbox";
