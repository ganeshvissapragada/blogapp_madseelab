import React from 'react';
import { CheckCircle, Download, Smartphone } from 'lucide-react';
import { usePWA } from '../hooks/usePWA';

const PWAStatus: React.FC = () => {
  const { isInstallable, isInstalled } = usePWA();

  if (isInstalled) {
    return (
      <div className="flex items-center space-x-2 text-green-400 text-sm" aria-live="polite">
        <CheckCircle className="w-4 h-4" aria-hidden="true" />
        <span>App Installed</span>
      </div>
    );
  }

  if (isInstallable) {
    return (
      <div className="flex items-center space-x-2 text-indigo-400 text-sm" aria-live="polite">
        <Download className="w-4 h-4" aria-hidden="true" />
        <span>Ready to Install</span>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2 text-gray-400 text-sm" aria-live="polite">
      <Smartphone className="w-4 h-4" aria-hidden="true" />
      <span>Web App</span>
    </div>
  );
};

export default PWAStatus;
