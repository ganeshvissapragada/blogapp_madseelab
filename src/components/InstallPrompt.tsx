import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, Monitor } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';
import { useToast } from '../contexts/ToastContext';

const InstallPrompt: React.FC = () => {
  const { isInstallable, isInstalled, installApp } = usePWA();
  const { showToast } = useToast();
  const [showPrompt, setShowPrompt] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if user has previously dismissed the prompt
    const hasBeenDismissed = localStorage.getItem('install-prompt-dismissed') === 'true';
    
    if (isInstallable && !isInstalled && !hasBeenDismissed) {
      // Show prompt after a short delay to avoid being intrusive
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [isInstallable, isInstalled]);

  const handleInstall = async () => {
    try {
      const success = await installApp();
      if (success) {
        showToast('BlogSphere installed successfully! 🎉', 'success');
        setShowPrompt(false);
      } else {
        showToast('Installation cancelled', 'info');
      }
    } catch (error) {
      console.error('Installation failed:', error);
      showToast('Installation failed. Please try again.', 'error');
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setDismissed(true);
    localStorage.setItem('install-prompt-dismissed', 'true');
  };

  // Don't show if not installable, already installed, or user dismissed
  if (!isInstallable || isInstalled || dismissed || !showPrompt) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 z-50 animate-slide-up">
      <div className="bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600/20 rounded-xl">
              <Download className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Install BlogSphere</h3>
              <p className="text-sm text-gray-400">Add to your home screen for quick access</p>
            </div>
          </div>
          <button
            onClick={handleDismiss}
            className="p-1 text-gray-400 hover:text-white transition-colors"
            aria-label="Dismiss installation prompt"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-300">
            <Smartphone className="w-4 h-4 text-indigo-400" />
            <span>Works offline</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-300">
            <Monitor className="w-4 h-4 text-indigo-400" />
            <span>Desktop & mobile</span>
          </div>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={handleInstall}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 font-medium"
          >
            <Download className="w-4 h-4" />
            <span>Install Now</span>
          </button>
          <button
            onClick={handleDismiss}
            className="px-4 py-3 text-gray-400 hover:text-white hover:bg-white/10 rounded-xl transition-all duration-200"
          >
            Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstallPrompt;
