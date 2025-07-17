import React, { useEffect, useState } from 'react';
import logo from '../assets/img/acm_and_acm-w_logo.png';

const Preloader = () => {
    const [progress, setProgress] = useState(0);
    const [slideOut, setSlideOut] = useState(false);
    const [logoVisible, setLogoVisible] = useState(false);
    const [textVisible, setTextVisible] = useState(false);
    const [phase, setPhase] = useState('loading');

    useEffect(() => {
        document.body.style.overflow = 'hidden';

        setTimeout(() => setLogoVisible(true), 200);
        setTimeout(() => setTextVisible(true), 800);
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setPhase('complete');
                    setTimeout(() => {
                        setPhase('exit');
                        setSlideOut(true);
                        setTimeout(() => {
                            const el = document.getElementById('preloader');
                            if (el) el.style.display = "none";
                            document.body.style.overflow = 'auto';
                        }, 1500);
                    }, 800);
                    return 100;
                }
                return prev + Math.random() * 2.5;
            });
        }, 60);

        return () => {
            clearInterval(interval);
            document.body.style.overflow = 'auto'; 
        };
    }, []);

    return (
        <>
            <style>{`
                @keyframes morphingGlow {
                  0%,100% { filter: drop-shadow(0 0 30px rgba(102,0,153,0.6)) drop-shadow(0 0 60px rgba(102,0,153,0.3)); transform: scale(1); }
                  33% { filter: drop-shadow(0 0 40px rgba(9,53,122,0.8)) drop-shadow(0 0 80px rgba(9,53,122,0.4)); transform: scale(1.05); }
                  66% { filter: drop-shadow(0 0 35px rgba(255,0,255,0.7)) drop-shadow(0 0 70px rgba(255,0,255,0.3)); transform: scale(0.95); }
                }
                @keyframes advancedFloat { 0%,100%{transform:translateY(0) rotate(0deg);} 25%{transform:translateY(-10px) rotate(1deg);} 50%{transform:translateY(-5px);} 75%{transform:translateY(-15px) rotate(-1deg);} }
                @keyframes particleOrbit { 0%{transform:rotate(0deg) translateX(80px) rotate(0);opacity:0;} 10%,90%{opacity:1;} 100%{transform:rotate(360deg) translateX(80px) rotate(-360deg);opacity:0;} }
                @keyframes waveProgress { 0%{background-position:0% 0%;transform:scaleY(1);} 50%{background-position:100% 0%;transform:scaleY(1.2);} 100%{background-position:200% 0%;transform:scaleY(1);} }
                @keyframes textGlitch { 0%,100%{transform:translateX(0);opacity:1;} 2%{transform:translateX(-2px);opacity:0.8;} 4%{transform:translateX(2px);opacity:0.9;} 6%{transform:translateX(0);} }
                @keyframes completionBurst { 0%{transform:scale(1);opacity:1;} 50%{transform:scale(1.2);opacity:0.8;} 100%{transform:scale(1);opacity:1;} }
                @keyframes gridPulse { 0%,100%{opacity:0.1;transform:scale(1);} 50%{opacity:0.3;transform:scale(1.02);} }
                @keyframes hologramFlicker { 0%,100%{opacity:1;} 50%{opacity:0.8;} 75%{opacity:0.9;} }
                @keyframes slideUpFade { 0%{opacity:0;transform:translateY(40px) scale(0.9);} 100%{opacity:1;transform:translateY(0) scale(1);} }
                @keyframes exitWarp { 0%{transform:translateY(0) scale(1);opacity:1;filter:blur(0);} 100%{transform:translateY(-100%) scale(0.8);opacity:0;filter:blur(10px);} }

                .animate-morphingGlow{animation:morphingGlow 3s ease-in-out infinite;}
                .animate-advancedFloat{animation:advancedFloat 4s ease-in-out infinite;}
                .animate-particleOrbit{animation:particleOrbit 8s linear infinite;}
                .animate-waveProgress{animation:waveProgress 3s ease-in-out infinite;}
                .animate-textGlitch{animation:textGlitch 4s infinite;}
                .animate-completionBurst{animation:completionBurst 0.6s ease-out;}
                .animate-gridPulse{animation:gridPulse 4s ease-in-out infinite;}
                .animate-hologramFlicker{animation:hologramFlicker 2s infinite;}
                .animate-slideUpFade{animation:slideUpFade 0.8s ease-out forwards;}
                .animate-exitWarp{animation:exitWarp 1.5s ease-in-out forwards;}
                ${[...Array(12)].map((_, i) => `.orbital-particle-${i + 1}{animation-delay:${i * 0.5}s;animation-duration:${8 + Math.random() * 4}s;}`).join('\n')}
                .progress-shimmer{background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,0.4) 50%,transparent 100%);animation:waveProgress 2s infinite;}
                .cyber-border{position:relative;overflow:hidden;}
                .cyber-border::before{content:'';position:absolute;top:-2px;left:-2px;right:-2px;bottom:-2px;background:linear-gradient(45deg,#660099,#09357A,#660099);border-radius:inherit;z-index:-1;animation:morphingGlow 3s ease-in-out infinite;}
            `}</style>

            <div id="preloader" className={`fixed top-0 left-0 w-full h-full flex flex-col items-center justify-center z-[10000] font-mono bg-gradient-to-br from-[#0a0a0a] via-[#1a1a2e] to-[#16213e] overflow-hidden transition-all duration-[1500ms] ${slideOut ? 'animate-exitWarp' : ''}`}>
                <div className="absolute top-0 left-0 w-full h-full bg-[length:60px_60px] bg-[linear-gradient(rgba(102,0,153,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(102,0,153,0.15)_1px,transparent_1px)] animate-gridPulse pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(102,0,153,0.2)_0%,rgba(9,53,122,0.1)_50%,transparent_70%)] animate-morphingGlow pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 w-[50vw] h-[50vw] max-w-[300px] max-h-[300px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,rgba(255,0,255,0.1)_0%,transparent_60%)] animate-pulse pointer-events-none"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                    {[...Array(12)].map((_, i) => (
                        <div key={i} className={`absolute w-[3px] h-[3px] bg-gradient-to-br from-[#660099] to-[#09357A] rounded-full animate-particleOrbit orbital-particle-${i + 1}`} style={{ transformOrigin: '0 0', filter: 'drop-shadow(0 0 4px rgba(102,0,153,0.8))' }}></div>
                    ))}
                </div>
                <div className="relative z-10 mb-20 px-4">
                    <div className={`cyber-border rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#660099]/20 to-[#09357A]/20 backdrop-blur-sm ${logoVisible ? 'animate-slideUpFade' : 'opacity-0'} ${phase === 'complete' ? 'animate-completionBurst' : ''}`}>
                        <div className="w-24 h-24 sm:w-36 sm:h-36 bg-gradient-to-br from-[#660099] to-[#09357A] rounded-2xl flex items-center justify-center animate-morphingGlow animate-advancedFloat">
                            <img src={logo} alt="ACM Logo" className="w-20 h-20 sm:w-28 sm:h-28 object-contain animate-hologramFlicker" />
                        </div>
                    </div>
                </div>
                <div className={`flex flex-col items-center gap-6 w-full max-w-md px-4 ${textVisible ? 'animate-slideUpFade' : 'opacity-0'}`}>
                    <div className="text-white text-base tracking-[3px] uppercase font-light animate-textGlitch">
                        {phase === 'loading' && 'Initializing'}
                        {phase === 'complete' && 'Complete'}
                        {phase === 'exit' && 'Welcome'}
                    </div>
                    <div className="relative w-full h-[6px] bg-white/5 overflow-hidden rounded-full backdrop-blur-sm">
                        <div className="absolute inset-0 progress-shimmer"></div>
                        <div className={`h-full bg-gradient-to-r from-[#660099] via-[#09357A] to-[#ff00ff] bg-[length:300%_100%] animate-waveProgress transition-all duration-300 ${phase === 'complete' ? 'animate-completionBurst' : ''}`} style={{ width: `${progress}%`, filter: 'drop-shadow(0 0 8px rgba(102, 0, 153, 0.8))' }} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin="0" aria-valuemax="100"></div>
                    </div>
                    <div className="text-white text-lg font-mono tracking-wider animate-hologramFlicker">
                        <span className="text-2xl">{Math.round(progress)}</span><span className="text-sm opacity-70">%</span>
                    </div>
                    <div className="text-center mt-2 text-white/60 text-sm tracking-wider">
                        {progress < 25 && 'Loading assets...'}
                        {progress >= 25 && progress < 50 && 'Initializing components...'}
                        {progress >= 50 && progress < 75 && 'Preparing interface...'}
                        {progress >= 75 && progress < 100 && 'Finalizing...'}
                        {progress >= 100 && 'Ready!'}
                    </div>
                </div>
                <div className={`absolute bottom-12 text-center ${textVisible ? 'animate-slideUpFade' : 'opacity-0'}`}>
                    <div className="text-lg text-white/80 tracking-[4px] uppercase font-light animate-textGlitch mb-2">UPES ACM-W Chapter</div>
                    <div className="text-xs text-white/40 tracking-[2px] uppercase">Excellence in Computing</div>
                </div>
                {phase === 'complete' && <div className="absolute inset-0 bg-gradient-to-r from-[#660099]/20 via-transparent to-[#09357A]/20 animate-completionBurst pointer-events-none"></div>}
            </div>
        </>
    );
};

export default Preloader;
