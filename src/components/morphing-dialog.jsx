// Create this file: src/components/morphing-dialog.jsx

import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

const MorphingDialogContext = createContext();

export const MorphingDialog = ({ children, transition = { duration: 0.3, ease: 'ease-in-out' } }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [triggerRect, setTriggerRect] = useState(null);
  const triggerRef = useRef(null);

  const openDialog = (rect) => {
    setTriggerRect(rect);
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeDialog = () => {
    setIsOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <MorphingDialogContext.Provider 
      value={{ 
        isOpen, 
        openDialog, 
        closeDialog, 
        triggerRect, 
        triggerRef,
        transition 
      }}
    >
      {children}
    </MorphingDialogContext.Provider>
  );
};

export const MorphingDialogTrigger = ({ children, className = "" }) => {
  const { openDialog, triggerRef } = useContext(MorphingDialogContext);

  const handleClick = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      openDialog(rect);
    }
  };

  return (
    <div 
      ref={triggerRef}
      className={`cursor-pointer ${className}`}
      onClick={handleClick}
    >
      {children}
    </div>
  );
};

export const MorphingDialogContainer = ({ children }) => {
  const { isOpen, closeDialog } = useContext(MorphingDialogContext);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        animation: 'fadeIn 0.3s ease-in-out'
      }}
      onClick={closeDialog}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes morphIn {
          from { 
            transform: scale(0.1) translate(var(--start-x, 0), var(--start-y, 0)); 
            opacity: 0;
          }
          to { 
            transform: scale(1) translate(0, 0); 
            opacity: 1;
          }
        }
        @keyframes morphOut {
          from { 
            transform: scale(1) translate(0, 0); 
            opacity: 1;
          }
          to { 
            transform: scale(0.1) translate(var(--start-x, 0), var(--start-y, 0)); 
            opacity: 0;
          }
        }
      `}</style>
      {children}
    </div>
  );
};

export const MorphingDialogContent = ({ children, className = "" }) => {
  const { triggerRect, transition } = useContext(MorphingDialogContext);
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current && triggerRect) {
      const content = contentRef.current;
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      // Calculate the offset from center
      const startX = triggerRect.left + triggerRect.width / 2 - windowWidth / 2;
      const startY = triggerRect.top + triggerRect.height / 2 - windowHeight / 2;
      
      content.style.setProperty('--start-x', `${startX}px`);
      content.style.setProperty('--start-y', `${startY}px`);
      content.style.animation = `morphIn ${transition.duration}s ${transition.ease}`;
    }
  }, [triggerRect, transition]);

  return (
    <div 
      ref={contentRef}
      className={`relative max-w-[95vw] max-h-[95vh] ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  );
};

export const MorphingDialogImage = ({ src, alt, className = "", style = {} }) => {
  return (
    <img 
      src={src} 
      alt={alt} 
      className={className}
      style={style}
      draggable={false}
    />
  );
};

export const MorphingDialogClose = ({ 
  children, 
  className = "",
  variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { delay: 0.3, duration: 0.1 } },
    exit: { opacity: 0, transition: { duration: 0 } },
  }
}) => {
  const { closeDialog } = useContext(MorphingDialogContext);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, variants.animate.transition.delay * 1000);

    return () => clearTimeout(timer);
  }, [variants.animate.transition.delay]);

  return (
    <button
      className={`${className} transition-all duration-200 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={closeDialog}
      style={{
        transform: isVisible ? 'scale(1)' : 'scale(0.8)'
      }}
    >
      {children}
    </button>
  );
};