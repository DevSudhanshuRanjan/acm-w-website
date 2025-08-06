import SectionHeader from './SectionHeader';
import AchievementCard from './AchievementCard';
import StatsCard from './StatsCard';

const achievements = [
  {
    title: 'Outstanding Chapter Award - 2023',
    description: 'Awarded by ACM India',
    icon: '🏆',
    colorScheme: 'yellow'
  },
  {
    title: 'Best Student Chapter Award for Outstanding Community Service - 2021',
    description: 'Awarded by ACM India',
    icon: '🌟',
    colorScheme: 'emerald'
  },
  {
    title: 'Student Chapter Excellence Award Winners for Outstanding Chapter Activities - 2020',
    description: 'Awarded by ACM International',
    icon: '🎯',
    colorScheme: 'violet'
  },
  {
    title: 'Best Student Chapter Award (Runner Up) - 2016',
    description: 'Awarded by ACM India',
    icon: '🥈',
    colorScheme: 'slate'
  }
];

const stats = [
  {
    title: 'YEAR OF ESTB.',
    value: '2014',
    icon: '📅',
    colorScheme: 'cyan'
  },
  {
    title: 'AWARDS WON',
    value: 3,
    icon: '🏅',
    colorScheme: 'pink',
    hasCounter: true
  },
  {
    title: 'HAPPY MEMBERS',
    value: 600,
    icon: '👥',
    colorScheme: 'green',
    hasCounter: true,
    suffix: '+'
  },
  {
    title: 'CUPS OF COFFEE',
    value: 1000,
    icon: '☕',
    colorScheme: 'amber',
    hasCounter: true,
    suffix: '+'
  }
];

const AchievementsSection = () => {
  return (
    <div className="achievements-section w-full min-h-screen relative text-white py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeader title="ACHIEVEMENTS" />

        {/* Awards Grid */}
        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <AchievementCard key={index} {...achievement} />
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AchievementsSection;
