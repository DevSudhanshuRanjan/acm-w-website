import SectionHeader from './SectionHeader';
import InitiativeCard from './InitiativeCard';

const initiatives = [
  {
    title: '21 Days Of Code',
    description: 'We launched 21 Days of Code to promote the environment for competitive programming and instil coding as second nature and a daily habit for 21 regular days. Every year, we witness active programmers come along with the spirit to learn, code and practice.',
    icon: '21',
    colorScheme: 'purple'
  },
  {
    title: 'CODE ANYTIME',
    description: 'Code Anytime is our round-the-year initiative to encourage free-spirited coding among beginners to amplify their passion for programming.',
    icon: '∞',
    colorScheme: 'blue'
  },
  {
    title: 'SPY-C',
    description: 'SPY-C is an initiative to build the core foundation of programming and aid students in overcoming their dread of programming by perfecting their knowledge of the C language through the help of their seniors.',
    icon: 'C',
    colorScheme: 'green'
  },
  {
    title: 'Hour Of Code',
    description: 'The CSR team puts their words to action, and brings smiles across the faces of the underprivileged society. The team parts education in the most exciting manner and makes the activities as interactive and intriguing as possible.',
    icon: '1h',
    colorScheme: 'orange'
  }
];

const InitiativesSection = () => {
  return (
    <div className="initiatives-section w-full min-h-screen relative text-white py-16 md:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a0033] via-[#0d1b2a] to-[#000000] z-[-1]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionHeader title="INITIATIVES" />

        {/* Initiatives Grid */}
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {initiatives.map((initiative, index) => (
            <InitiativeCard key={index} {...initiative} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default InitiativesSection;
