const InitiativeCard = ({ 
  title, 
  description, 
  icon, 
  colorScheme = 'purple' // purple, blue, green, orange
}) => {
  const colorMap = {
    purple: {
      bg: 'from-purple-900/20 to-pink-900/20',
      border: 'border-purple-500/30',
      hover: 'from-purple-600/20 to-pink-600/20',
      gradient: 'from-purple-500 to-pink-500',
      text: 'text-purple-300'
    },
    blue: {
      bg: 'from-blue-900/20 to-cyan-900/20',
      border: 'border-blue-500/30',
      hover: 'from-blue-600/20 to-cyan-600/20',
      gradient: 'from-blue-500 to-cyan-500',
      text: 'text-blue-300'
    },
    green: {
      bg: 'from-green-900/20 to-teal-900/20',
      border: 'border-green-500/30',
      hover: 'from-green-600/20 to-teal-600/20',
      gradient: 'from-green-500 to-teal-500',
      text: 'text-green-300'
    },
    orange: {
      bg: 'from-orange-900/20 to-red-900/20',
      border: 'border-orange-500/30',
      hover: 'from-orange-600/20 to-red-600/20',
      gradient: 'from-orange-500 to-red-500',
      text: 'text-orange-300'
    }
  };

  const colors = colorMap[colorScheme];

  return (
    <div className={`initiative-card group relative overflow-hidden bg-gradient-to-br ${colors.bg} backdrop-blur-md border ${colors.border} rounded-2xl p-6 md:p-8 transform transition-all duration-300 hover:scale-105 hover:rotate-1`}>
      <div className={`absolute inset-0 bg-gradient-to-br from-transparent to-transparent group-hover:${colors.hover} transition-all duration-500 rounded-2xl`}></div>
      <div className={`absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br ${colors.gradient}/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-500`}></div>

      <div className="relative z-10">
        <div className="flex items-center mb-4">
          <div className={`w-12 h-12 bg-gradient-to-r ${colors.gradient} rounded-lg flex items-center justify-center mr-4 group-hover:rotate-180 transition-transform duration-500`}>
            <span className="text-white font-bold text-xl">{icon}</span>
          </div>
          <h3 className={`text-xl md:text-2xl font-bold text-white group-hover:${colors.text} transition-colors duration-300`}>
            {title}
          </h3>
        </div>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed group-hover:text-white transition-colors duration-300">
          {description}
        </p>
      </div>

      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
      </div>
    </div>
  );
};

export default InitiativeCard;
