const AchievementCard = ({
  title,
  description,
  icon,
  colorScheme = 'yellow' // yellow, emerald, violet, slate
}) => {
  const colorMap = {
    yellow: {
      bg: 'from-yellow-900/20 to-orange-900/20',
      border: 'border-yellow-500/30',
      hover: 'from-yellow-600/20 to-orange-600/20',
      gradient: 'from-yellow-500 to-orange-500',
      text: 'text-yellow-300'
    },
    emerald: {
      bg: 'from-emerald-900/20 to-teal-900/20',
      border: 'border-emerald-500/30',
      hover: 'from-emerald-600/20 to-teal-600/20',
      gradient: 'from-emerald-500 to-teal-500',
      text: 'text-emerald-300'
    },
    violet: {
      bg: 'from-violet-900/20 to-indigo-900/20',
      border: 'border-violet-500/30',
      hover: 'from-violet-600/20 to-indigo-600/20',
      gradient: 'from-violet-500 to-indigo-500',
      text: 'text-violet-300'
    },
    slate: {
      bg: 'from-slate-900/20 to-gray-900/20',
      border: 'border-slate-500/30',
      hover: 'from-slate-600/20 to-gray-600/20',
      gradient: 'from-slate-500 to-gray-500',
      text: 'text-slate-300'
    }
  };

  const colors = colorMap[colorScheme];

  return (
    <div className={`achievement-card group relative overflow-hidden bg-gradient-to-br ${colors.bg} backdrop-blur-md border ${colors.border} rounded-3xl p-6 md:p-8 transform transition-all duration-700 hover:scale-105 hover:rotate-1`}>
      <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:${colors.hover} transition-all duration-500 rounded-3xl`}></div>
      <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>

      <div className="relative z-10">
        <div className="flex items-start mb-6">
          <div className={`w-16 h-16 bg-gradient-to-r ${colors.gradient} rounded-2xl flex items-center justify-center mr-4 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500 shadow-lg`}>
            <span className="text-white text-2xl">{icon}</span>
          </div>
          <div className="flex-1">
            <h3 className={`text-lg md:text-xl font-bold text-white group-hover:${colors.text} transition-colors duration-300 leading-tight`}>
              {title}
            </h3>
            <p className="text-gray-400 text-sm md:text-base mt-2 group-hover:text-gray-300 transition-colors duration-300">
              {description}
            </p>
          </div>
        </div>

        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform group-hover:scale-100 scale-75">
          <div className={`w-8 h-8 bg-gradient-to-r ${colors.gradient} rounded-full flex items-center justify-center animate-pulse`}>
            <span className="text-white text-xs font-bold">✓</span>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      </div>
    </div>
  );
};

export default AchievementCard;
