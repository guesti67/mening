import { HobbyItem } from '../types';

export const hobbyData: HobbyItem[] = [
  {
    id: 'gaming',
    title: 'Gaming',
    emoji: '🎮',
    tagline: 'Strategy, Logic & Reflexes',
    description: 'Immersing in complex strategy simulations, fast-paced puzzle-solving, and competitive cooperative challenges that sharpen tactical thinking, spatial awareness, and rapid decision making under pressure.',
    highlights: [
      'Strategic Problem Solving',
      'High-Speed Reflexes & Hand-Eye Coordination',
      'System Mechanics & Game Logic Exploration',
      'Teamwork & Tactical Communication'
    ],
    gradient: 'from-orange-500/20 via-red-500/10 to-transparent',
    glow: 'rgba(255, 122, 0, 0.3)',
    iconName: 'Gamepad2'
  },
  {
    id: 'swimming',
    title: 'Swimming',
    emoji: '🏊',
    tagline: 'Discipline, Endurance & Focus',
    description: 'Practicing regular swimming sessions to cultivate physical resilience, lung capacity, consistent pacing, and a clear, focused mental state that rejuvenates energy for intensive coding and academic pursuits.',
    highlights: [
      'Physical Stamina & Full-Body Strength',
      'Breath Control & Mental Clarity',
      'Strict Training Discipline',
      'Stress Relief & Peak Wellness'
    ],
    gradient: 'from-emerald-500/20 via-blue-500/10 to-transparent',
    glow: 'rgba(0, 200, 83, 0.3)',
    iconName: 'Waves'
  }
];
