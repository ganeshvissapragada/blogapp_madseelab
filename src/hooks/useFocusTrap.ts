import { useEffect, useRef } from 'react';

/**
 * A hook that traps focus within a specified element
 * Useful for modal dialogs, dropdown menus, etc.
 */
export const useFocusTrap = (isActive: boolean = true) => {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!isActive || !el) return;

    // Function to trap focus
    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      
      const focusableEls = el.querySelectorAll(
        'a[href]:not([disabled]), button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      
      const firstFocusable = focusableEls[0] as HTMLElement;
      const lastFocusable = focusableEls[focusableEls.length - 1] as HTMLElement;
      
      // If going backwards (shift+tab) and at the first focusable element, wrap to last
      if (e.shiftKey && document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable.focus();
      }
      // If going forwards (tab) and at the last focusable element, wrap to first
      else if (!e.shiftKey && document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable.focus();
      }
    };

    // Store the previously focused element to restore focus when trap is removed
    const previouslyFocused = document.activeElement as HTMLElement;
    
    // Focus the first focusable element in the trap
    const autoFocus = el.querySelector('[autofocus]') as HTMLElement;
    const firstFocusable = el.querySelector(
      'a[href]:not([disabled]), button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ) as HTMLElement;
    
    if (autoFocus) {
      autoFocus.focus();
    } else if (firstFocusable) {
      firstFocusable.focus();
    }
    
    // Add event listener for keydown
    el.addEventListener('keydown', handleTabKey);
    
    return () => {
      el.removeEventListener('keydown', handleTabKey);
      // Restore focus when the trap is removed
      if (previouslyFocused && 'focus' in previouslyFocused) {
        previouslyFocused.focus();
      }
    };
  }, [isActive]);
  
  return elRef;
};

export default useFocusTrap;
