import { JourneyMilestone } from '../types';

export const journeyMilestones: JourneyMilestone[] = [
  {
    id: 'school',
    year: '2021–2026',
    title: 'School Education',
    institution: 'School',
    category: 'General',
    status: 'active',
    level: 1,
    xp: '+2,500 XP',
    description: 'Foundational academic education, developing strong study discipline, analytical thought processes, and collaborative learning skills.',
    skillsUnlocked: ['Academic Discipline', 'Analytical Thinking', 'Critical Reading', 'Team Collaboration'],
    color: '#00C853',
    glowColor: 'rgba(0, 200, 83, 0.4)',
    iconName: 'School',
    coordinates: {
      desktop: { x: 15, y: 30 }
    }
  },
  {
    id: 'registan-english',
    year: '2023–2026',
    title: 'English Course',
    institution: 'Registan',
    category: 'Language',
    status: 'active',
    level: 2,
    xp: '+4,200 XP',
    description: 'Comprehensive English language mastery focusing on international communication, technical reading comprehension, and fluency.',
    skillsUnlocked: ['Global Communication', 'Technical English', 'Grammar & Vocabulary', 'Public Speaking'],
    color: '#3B82F6',
    glowColor: 'rgba(59, 130, 246, 0.4)',
    iconName: 'Languages',
    coordinates: {
      desktop: { x: 38, y: 70 }
    }
  },
  {
    id: 'robbit-it',
    year: '2024–2026',
    title: 'Programming & CS',
    institution: 'Robbit IT',
    category: 'Tech',
    status: 'active',
    level: 3,
    xp: '+6,800 XP',
    description: 'Hands-on software development training, computational logic, algorithm design, and modern interactive web engineering.',
    skillsUnlocked: ['Frontend Web Dev', 'Algorithm Design', 'Computational Logic', 'Git & Project Building'],
    color: '#FF7A00',
    glowColor: 'rgba(255, 122, 0, 0.5)',
    iconName: 'Code',
    coordinates: {
      desktop: { x: 65, y: 25 }
    }
  },
  {
    id: 'registan-math',
    year: '2025–2026',
    title: 'Advanced Mathematics',
    institution: 'Registan',
    category: 'Mathematics',
    status: 'mastering',
    level: 4,
    xp: '+8,500 XP',
    description: 'Deep mathematical problem solving, rigorous numerical analysis, competitive logic puzzles, and foundational algorithms.',
    skillsUnlocked: ['Mathematical Logic', 'Abstract Reasoning', 'Algebra & Geometry', 'Olympiad Problem Solving'],
    color: '#A855F7',
    glowColor: 'rgba(168, 85, 247, 0.5)',
    iconName: 'Calculator',
    coordinates: {
      desktop: { x: 88, y: 65 }
    }
  }
];
