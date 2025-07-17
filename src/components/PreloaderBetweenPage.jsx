import React, { useEffect, useRef, useState } from 'react';
import logo from '../assets/img/acm_and_acm-w_logo.png';

const PreloaderBetweenPage = ({ fadeOut }) => {
  const fgRef = useRef(null);
  const bgRef = useRef(null);
  const [progressActive, setProgressActive] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setProgressActive(true);
    }, 100); // Delay to trigger progress bar animation after mount
  }, []);

  useEffect(() => {
    const particleground = (() => {
      function extend(a, ...args) {
        for (let b of args) if (b) for (let d in b) a[d] = b[d];
        return a;
      }

      function ParticleGround(el, options) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const settings = extend({
          minSpeedX: 0.1, maxSpeedX: 0.5,
          minSpeedY: 0.1, maxSpeedY: 0.5,
          directionX: 'center', directionY: 'center',
          density: 15000, dotColor: '#fff',
          lineColor: '#fff', particleRadius: 4,
          lineWidth: 1, proximity: 100, parallax: true,
          parallaxMultiplier: 5,
        }, options);

        const particles = [];

        function Particle() {
          this.position = {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
          };
          this.speed = {
            x: (Math.random() - 0.5) * settings.maxSpeedX,
            y: (Math.random() - 0.5) * settings.maxSpeedY,
          };
        }

        Particle.prototype.draw = function () {
          ctx.beginPath();
          ctx.arc(this.position.x, this.position.y, settings.particleRadius, 0, 2 * Math.PI);
          ctx.fill();
        };

        Particle.prototype.update = function () {
          this.position.x += this.speed.x;
          this.position.y += this.speed.y;
          if (this.position.x < 0 || this.position.x > canvas.width) this.speed.x *= -1;
          if (this.position.y < 0 || this.position.y > canvas.height) this.speed.y *= -1;
        };

        function init() {
          Object.assign(canvas.style, {
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '100%',
            pointerEvents: 'none',
          });
          el.appendChild(canvas);
          resize();
          for (let i = 0; i < (canvas.width * canvas.height) / settings.density; i++) {
            particles.push(new Particle());
          }
          animate();
          window.addEventListener('resize', resize);
        }

        function resize() {
          canvas.width = el.offsetWidth;
          canvas.height = el.offsetHeight;
          ctx.fillStyle = settings.dotColor;
          ctx.strokeStyle = settings.lineColor;
          ctx.lineWidth = settings.lineWidth;
        }

        function animate() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          particles.forEach(p => {
            p.update();
            p.draw();
          });
          requestAnimationFrame(animate);
        }

        init();
        return { destroy: () => el.removeChild(canvas) };
      }

      return ParticleGround;
    })();

    const fg = fgRef.current && particleground(fgRef.current, {
      dotColor: 'rgba(255,255,255,0.8)',
      lineColor: 'rgba(255,255,255,0.05)',
      proximity: 200,
      particleRadius: 3,
    });

    const bg = bgRef.current && particleground(bgRef.current, {
      dotColor: 'rgba(255,255,255,0.2)',
      lineColor: 'rgba(255,255,255,0.02)',
      minSpeedX: 0.05, maxSpeedX: 0.1,
      minSpeedY: 0.05, maxSpeedY: 0.1,
      proximity: 80,
      particleRadius: 2,
    });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      fg?.destroy();
      bg?.destroy();
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] overflow-hidden transition-opacity duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <style>{`
        @keyframes pulseGlow {
          0% {
            filter: drop-shadow(0 0 30px rgba(102,0,153,0.6)) drop-shadow(0 0 60px rgba(255,0,255,0.3));
            transform: scale(1);
          }
          33% {
            filter: drop-shadow(0 0 40px rgba(255,0,255,0.7)) drop-shadow(0 0 80px rgba(255,0,255,0.3));
            transform: scale(1.05);
          }
          66% {
            filter: drop-shadow(0 0 35px rgba(102,0,153,0.6)) drop-shadow(0 0 70px rgba(255,0,255,0.3));
            transform: scale(0.95);
          }
          100% {
            filter: drop-shadow(0 0 30px rgba(102,0,153,0.6)) drop-shadow(0 0 60px rgba(255,0,255,0.3));
            transform: scale(1);
          }
        }
        .logo-glow {
          animation: pulseGlow 4s ease-in-out infinite;
        }
      `}</style>

      <div
        ref={bgRef}
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, rgba(30,0,60,0.9), rgba(60,0,90,0.9), rgba(102,0,153,0.8))`,
        }}
      />

      <div ref={fgRef} className="absolute inset-0" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-6">
          <img src={logo} alt="Logo" className="w-28 md:w-36 logo-glow" />
          <div className="text-white text-lg md:text-xl tracking-widest">Loading...</div>

          {/* Animated Progress Bar */}
          <div className="w-64 h-1 bg-white/20 rounded overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-[3000ms]"
              style={{ width: progressActive ? '100%' : '0%' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreloaderBetweenPage;
