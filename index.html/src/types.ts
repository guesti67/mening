export interface JourneyMilestone {
  id: string;
  year: string;
  title: string;
  institution: string;
  category: 'General' | 'Language' | 'Tech' | 'Mathematics';
  status: 'active' | 'in-progress' | 'mastering';
  level: number;
  xp: string;
  description: string;
  skillsUnlocked: string[];
  color: string;
  glowColor: string;
  iconName: 'School' | 'Languages' | 'Code' | 'Calculator' | 'Award' | 'Sparkles';
  coordinates: {
    desktop: { x: number; y: number };
  };
}

export interface SkillItem {
  id: string;
  name: string;
  percentage: number;
  category: string;
  description: string;
  iconName: 'Laptop' | 'Sigma' | 'BookOpen' | 'BrainCircuit' | 'Zap';
  color: string;
}

export interface GoalItem {
  id: string;
  number: string;
  title: string;
  timeline: string;
  description: string;
  iconName: 'Terminal' | 'Cpu' | 'Globe' | 'Compass' | 'Rocket';
  status: 'In Progress' | 'Upcoming' | 'Focus Area';
  tags: string[];
}

export interface HobbyItem {
  id: string;
  title: string;
  emoji: string;
  tagline: string;
  description: string;
  highlights: string[];
  gradient: string;
  glow: string;
  iconName: 'Gamepad2' | 'Waves';
}

export interface PersonalProfile {
  fullName: string;
  nickname: string;
  age: number;
  city: string;
  country: string;
  bio: string;
  subtitles: string[];
  socials: {
    github: string;
    telegram: string;
    instagram: string;
    email: string;
  };
}
