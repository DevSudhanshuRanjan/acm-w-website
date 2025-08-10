import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

const MorphingDialogContext = createContext();

export const MorphingDialog = ({ children, transition = { duration: 0.3, ease: 'ease-in-out' } }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [triggerRect, setTriggerRect] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const triggerRef = useRef(null);

  const openDialog = (rect) => {
    // Store current scroll position
    setScrollPosition(window.pageYOffset || document.documentElement.scrollTop);
    setTriggerRect(rect);
    setIsOpen(true);
    
    // Prevent body scroll and maintain position
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollPosition}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
  };

  const closeDialog = () => {
    setIsOpen(false);
    
    // Restore body scroll and position
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
    document.body.style.overflow = '';
    
    // Restore scroll position
    window.scrollTo(0, scrollPosition);
  };

  return (
    <MorphingDialogContext.Provider 
      value={{ 
        isOpen, 
        openDialog, 
        closeDialog, 
        triggerRect, 
        triggerRef,
        transition,
        scrollPosition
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

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closeDialog();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, closeDialog]);

  if (!isOpen) return null;

  return createPortal(
    <div 
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(8px)',
        animation: 'fadeIn 0.3s ease-in-out',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        position: 'fixed',
        zIndex: 99999
      }}
      onClick={closeDialog}
    >
      <style>{`
        @keyframes fadeIn {
          from { 
            opacity: 0; 
            backdrop-filter: blur(0px);
          }
          to { 
            opacity: 1; 
            backdrop-filter: blur(8px);
          }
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
    </div>,
    document.body
  );
};

export const MorphingDialogContent = ({ children, className = "" }) => {
  const { triggerRect, transition, scrollPosition } = useContext(MorphingDialogContext);
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current && triggerRect) {
      const content = contentRef.current;
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      // Calculate the offset from center of viewport (not considering scroll)
      const viewportCenterX = windowWidth / 2;
      const viewportCenterY = windowHeight / 2;
      
      // Adjust trigger position relative to viewport (not document)
      const triggerCenterX = triggerRect.left + triggerRect.width / 2;
      const triggerCenterY = triggerRect.top + triggerRect.height / 2;
      
      const startX = triggerCenterX - viewportCenterX;
      const startY = triggerCenterY - viewportCenterY;
      
      content.style.setProperty('--start-x', `${startX}px`);
      content.style.setProperty('--start-y', `${startY}px`);
      content.style.animation = `morphIn ${transition.duration}s ${transition.ease}`;
    }
  }, [triggerRect, transition, scrollPosition]);

  return (
    <div 
      ref={contentRef}
      className={`relative max-w-[90vw] max-h-[90vh] flex items-center justify-center ${className}`}
      onClick={(e) => e.stopPropagation()}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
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
      className={`max-w-full max-h-full object-contain ${className}`}
      style={{
        maxWidth: '90vw',
        maxHeight: '90vh',
        width: 'auto',
        height: 'auto',
        ...style
      }}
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
        transform: isVisible ? 'scale(1)' : 'scale(0.8)',
        position: 'absolute',
        zIndex: 100000
      }}
      aria-label="Close dialog"
    >
      {children}
    </button>
  );
};